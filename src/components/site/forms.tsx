import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Info, MessageCircle } from "lucide-react";
import { createBooking, createEnquiry } from "@/lib/bookings.functions";
import { formatINR, type Product } from "@/lib/catalog";
import { STAYS } from "@/lib/catalog";
import { advanceLabel, eligibleOptions, quote } from "@/lib/pricing";
import { whatsappLink } from "@/lib/site";
import { CAMP_LOCATIONS, CAMP_PRICE, COTTAGE_MIN_PERSONS, COTTAGE_PRICE, inr } from "@/lib/camps";

const field = "mt-1.5 w-full min-h-12 rounded-[2px] border border-input bg-card px-3.5 py-3 text-base outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {children}
    </label>
  );
}

const SAVE_FAILED = "We couldn't save this online right now. Please send it on WhatsApp instead — your details are already filled in.";

/** Validation failures are the visitor's to fix; anything else is a server problem. */
function explain(e: unknown): { message: string; saveFailed: boolean } {
  const m = e instanceof Error ? e.message : "";
  const invalid = m.startsWith("[") || m.includes('"path"') || /valid|must be|Enter a/i.test(m);
  if (invalid) return { message: "Please check your name and phone number (and dates) and try again.", saveFailed: false };
  return { message: SAVE_FAILED, saveFailed: true };
}

function FormError({ message, whatsapp }: { message: string; whatsapp?: string | null }) {
  return (
    <div role="alert" className="mt-4 space-y-3 text-sm">
      <p className="font-semibold text-destructive">{message}</p>
      {whatsapp && (
        <a href={whatsappLink(whatsapp)} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
          <MessageCircle size={16} /> Send on WhatsApp
        </a>
      )}
    </div>
  );
}

type BookingResult = Awaited<ReturnType<typeof createBooking>> & { advanceLabel: string };

export function BookingForm({ product }: { product: Product }) {
  const submit = useServerFn(createBooking);
  const [travellers, setTravellers] = useState(product.options[0]?.minTravellers ?? (product.type === "stay" ? 2 : 1));
  const options = useMemo(() => eligibleOptions(product, travellers), [product, travellers]);
  const [optionId, setOptionId] = useState(product.options[0]?.id ?? "");
  const activeId = options.some((o) => o.id === optionId) ? optionId : options[0]?.id ?? "";
  const q = activeId ? quote(product, activeId, travellers) : null;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const [done, setDone] = useState<BookingResult | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setErr(null);
    setFallback(null);
    try {
      const res = await submit({
        data: {
          slug: product.slug,
          optionId: activeId,
          travellers,
          travelDate: String(f.get("date") ?? ""),
          name: String(f.get("name") ?? ""),
          phone: String(f.get("phone") ?? ""),
          email: String(f.get("email") ?? ""),
          notes: String(f.get("notes") ?? ""),
        },
      });
      setDone({ ...res, advanceLabel: advanceLabel(product) });
    } catch (e) {
      const x = explain(e);
      setErr(x.message);
      if (x.saveFailed) setFallback(`Hi Rural Camps, I'd like to book ${product.title} (${options.find((o) => o.id === activeId)?.label ?? ""}) for ${travellers} person(s)${String(f.get("date") ?? "") ? ` on ${String(f.get("date"))}` : ""}. My name is ${String(f.get("name") ?? "")}, phone ${String(f.get("phone") ?? "")}.`);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const msg = `Hi Rural Camps, I just requested a booking. Reference ${done.reference} — ${done.title} (${done.option}), ${done.travellers} traveller(s).`;
    return (
      <div className="border border-border bg-card p-6 md:p-8">
        <CheckCircle2 className="text-primary" size={36} />
        <h3 className="mt-4 text-3xl">Booking request received</h3>
        <p className="mt-2 text-muted-foreground">Your reference is</p>
        <p className="font-display text-4xl text-primary">{done.reference}</p>
        {done.totalPaise != null ? (
          <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-4 text-sm">
            <div><dt className="text-muted-foreground">Total</dt><dd className="font-bold">{formatINR(done.totalPaise)}</dd></div>
            <div><dt className="text-muted-foreground">{done.advanceLabel} advance</dt><dd className="font-bold">{formatINR(done.advancePaise!)}</dd></div>
            <div><dt className="text-muted-foreground">Balance</dt><dd className="font-bold">{formatINR(done.balancePaise!)}</dd></div>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">We'll share a price for your group shortly.</p>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          Payment status: <strong>Not paid yet</strong>. Our team will check availability and send UPI / bank details for the advance on WhatsApp.
        </p>
        <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn btn-primary mt-6">
          <MessageCircle size={18} /> Send reference on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-border bg-card p-6 md:p-8">
      <h3 className="text-3xl">Request to book</h3>
      <div className="grid grid-cols-2 gap-4">
        <Field label={product.options[0]?.unit === "camp" ? "Persons" : "Travellers"}>
          <input type="number" min={1} max={100} value={travellers} onChange={(e) => setTravellers(Math.max(1, Math.min(100, Number(e.target.value) || 1)))} className={field} required />
        </Field>
        {product.startDate ? (
          <Field label="Date"><input disabled value={product.dateLabel} className={`${field} opacity-70`} /></Field>
        ) : (
          <Field label="Preferred date"><input type="date" name="date" className={field} required /></Field>
        )}
      </div>
      <Field label="Option">
        {options.length ? (
          <select value={activeId} onChange={(e) => setOptionId(e.target.value)} className={field}>
            {options.map((o) => (
              <option key={o.id} value={o.id}>{o.label} — {o.pricePaise != null ? `${formatINR(o.pricePaise)}/${o.unit}` : "Price on request"}</option>
            ))}
          </select>
        ) : (
          <p className="mt-1.5 text-sm text-muted-foreground">No rate for this group size — please send an enquiry instead.</p>
        )}
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name"><input name="name" required minLength={2} maxLength={100} className={field} autoComplete="name" /></Field>
        <Field label="Mobile / WhatsApp"><input name="phone" required type="tel" maxLength={20} className={field} autoComplete="tel" /></Field>
      </div>
      <Field label="Email (optional)"><input name="email" type="email" maxLength={255} className={field} autoComplete="email" /></Field>
      <Field label="Notes (optional)"><textarea name="notes" rows={3} maxLength={1000} className={field} /></Field>

      {q && !("error" in q) && (
        <div className="bg-secondary p-4 text-sm">
          {q.totalPaise != null ? (
            <dl className="grid grid-cols-3 gap-2">
              <div><dt className="text-muted-foreground">Total</dt><dd className="text-lg font-bold">{formatINR(q.totalPaise)}</dd></div>
              <div><dt className="text-muted-foreground">Advance ({advanceLabel(product)})</dt><dd className="text-lg font-bold text-primary">{formatINR(q.advancePaise!)}</dd></div>
              <div><dt className="text-muted-foreground">Balance</dt><dd className="text-lg font-bold">{formatINR(q.balancePaise!)}</dd></div>
            </dl>
          ) : (
            <p>Price on request — we'll send you a quote.</p>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            No payment is taken now. We confirm availability first, then share advance payment details.
            {product.type === "stay" ? " The remaining 50% is paid before your camp or room is allotted." : " Cancellation terms are shared before you pay."}
          </p>
        </div>
      )}
      {err && <FormError message={err} whatsapp={fallback} />}
      <button disabled={busy || !options.length} className="btn btn-primary w-full disabled:opacity-50">
        {busy ? "Sending…" : "Request Booking"}
      </button>
    </form>
  );
}

const CATEGORIES = ["Private tour", "Custom tour", "Birthday camping", "Couple camping", "College group trip", "Corporate group tour", "Private event", "Family trip", "Camping / rural stay", "Other"];

export function EnquiryForm({ defaultCategory = "Custom tour", title = "Get a custom quote" }: { defaultCategory?: string; title?: string }) {
  const submit = useServerFn(createEnquiry);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "");
    const t = Number(s("travellers"));
    setBusy(true);
    setErr(null);
    setFallback(null);
    try {
      await submit({
        data: {
          category: s("category"),
          name: s("name"),
          phone: s("phone"),
          email: s("email"),
          travellers: t > 0 ? t : undefined,
          desiredDate: s("date"),
          pickupPoint: s("pickup"),
          budget: s("budget"),
          preference: s("preference"),
          message: s("message"),
        },
      });
      setSent(`Hi Rural Camps, I just sent an enquiry (${s("category")}) for ${t || "?"} traveller(s). My name is ${s("name")}.`);
    } catch (e) {
      const x = explain(e);
      setErr(x.message);
      if (x.saveFailed) setFallback(`Hi Rural Camps, enquiry (${s("category")}) for ${t || "?"} traveller(s)${s("date") ? `, date ${s("date")}` : ""}${s("pickup") ? `, pickup ${s("pickup")}` : ""}. My name is ${s("name")}, phone ${s("phone")}. ${s("message")}`.trim());
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-border bg-card p-6 text-card-foreground md:p-8">
        <CheckCircle2 className="text-primary" size={36} />
        <h3 className="mt-4 text-3xl">Thank you — we've got it.</h3>
        <p className="mt-2 text-muted-foreground">Our team will call or WhatsApp you soon. Want a faster reply?</p>
        <a href={whatsappLink(sent)} target="_blank" rel="noreferrer" className="btn btn-primary mt-6">
          <MessageCircle size={18} /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-border bg-card p-6 text-card-foreground md:p-8">
      <h3 className="text-3xl">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name"><input name="name" required minLength={2} maxLength={100} className={field} autoComplete="name" /></Field>
        <Field label="Mobile / WhatsApp"><input name="phone" type="tel" required maxLength={20} className={field} autoComplete="tel" /></Field>
        <Field label="Enquiry type">
          <select name="category" defaultValue={defaultCategory} className={field}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Travellers"><input name="travellers" type="number" min={1} max={500} className={field} /></Field>
        <Field label="Desired date"><input name="date" type="date" className={field} /></Field>
        <Field label="Pickup point"><input name="pickup" maxLength={120} placeholder="e.g. Bhubaneswar, Koraput" className={field} /></Field>
        <Field label="Budget (optional)"><input name="budget" maxLength={60} className={field} /></Field>
        <Field label="Preference">
          <select name="preference" className={field} defaultValue="No preference">
            <option>No preference</option><option>Standard</option><option>Deluxe</option>
          </select>
        </Field>
      </div>
      <Field label="Special requests"><textarea name="message" rows={3} maxLength={1500} className={field} /></Field>
      <Field label="Email (optional)"><input name="email" type="email" maxLength={255} className={field} /></Field>
      {err && <FormError message={err} whatsapp={fallback} />}
      <button disabled={busy} className="btn btn-primary w-full disabled:opacity-50">
        {busy ? "Sending…" : "Get Custom Quote"}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Camping enquiry — asks for availability; never confirms a booking by itself.
 * ---------------------------------------------------------------------------------------------- */
const OTHER_STAYS = STAYS.map((s) => ({ value: s.slug, label: s.title }));
const LOCATION_OPTIONS = [
  ...CAMP_LOCATIONS.map((l) => ({ value: l.slug, label: `${l.name} — ${l.experience}` })),
  ...OTHER_STAYS,
  { value: "not-sure", label: "Not sure yet — help me choose" },
];
const labelFor = (v: string) =>
  CAMP_LOCATIONS.find((l) => l.slug === v)?.name ?? OTHER_STAYS.find((s) => s.value === v)?.label ?? "Not sure yet";

const todayISO = () => new Date().toISOString().slice(0, 10);

export function CampEnquiryForm({ defaultLocation = "", title = "Plan your camping trip" }: { defaultLocation?: string; title?: string }) {
  const submit = useServerFn(createEnquiry);
  const [location, setLocation] = useState(LOCATION_OPTIONS.some((o) => o.value === defaultLocation) ? defaultLocation : "");
  const [stayType, setStayType] = useState<"Camping" | "Cottage">("Camping");
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const isNewLocation = CAMP_LOCATIONS.some((l) => l.slug === location);
  const cottageAllowed = location === "thuria-camp-ground-1" || location === "not-sure" || location === "";
  const showType = isNewLocation || location === "not-sure" || location === "";
  const type = cottageAllowed ? stayType : "Camping";

  const estimate = !isNewLocation
    ? null
    : type === "Cottage"
      ? { total: Math.max(guests, COTTAGE_MIN_PERSONS) * COTTAGE_PRICE, note: guests < COTTAGE_MIN_PERSONS ? `Billed for the ${COTTAGE_MIN_PERSONS}-person room minimum.` : "Room allocation for your group is confirmed by our team." }
      : { total: guests * CAMP_PRICE, note: "GST included. Subject to camp availability." };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    const checkOut = s("checkOut");
    if (checkIn && checkOut && checkOut <= checkIn) {
      setErr("Check-out must be after check-in.");
      return;
    }
    setBusy(true);
    setErr(null);
    setFallback(null);
    const locationLabel = labelFor(location || "not-sure");
    try {
      await submit({
        data: {
          category: "Camping / rural stay",
          name: s("name"),
          phone: s("phone"),
          travellers: guests,
          desiredDate: checkIn,
          checkOut,
          location: locationLabel,
          ...(showType ? { stayType: type } : {}),
          message: s("message"),
        },
      });
      setSent(
        `Hi Rural Camps, I just sent an enquiry: ${locationLabel}${showType ? `, ${type}` : ""}, ${guests} guest(s)${checkIn ? `, check-in ${checkIn}` : ""}${checkOut ? `, check-out ${checkOut}` : ""}. My name is ${s("name")}.`,
      );
    } catch (e) {
      const x = explain(e);
      setErr(x.message);
      if (x.saveFailed) setFallback(`Hi Rural Camps, camping enquiry: ${locationLabel}${showType ? `, ${type}` : ""}, ${guests} guest(s)${checkIn ? `, check-in ${checkIn}` : ""}${checkOut ? `, check-out ${checkOut}` : ""}. My name is ${s("name")}, phone ${s("phone")}. ${s("message")}`.trim());
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-border bg-card p-6 md:p-10" role="status">
        <CheckCircle2 className="text-forest" size={36} strokeWidth={1.5} />
        <h3 className="mt-4 text-3xl">Enquiry received — thank you.</h3>
        <p className="mt-3 text-muted-foreground">
          This is not a confirmed booking yet. Our team will check availability and call or WhatsApp you. Your booking is confirmed once the 50% advance is paid.
        </p>
        <a href={whatsappLink(sent)} target="_blank" rel="noreferrer" className="btn btn-primary mt-7">
          <MessageCircle size={18} /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-border bg-card p-6 text-card-foreground md:p-10">
      <h3 className="text-3xl md:text-4xl">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">Send your details and we'll confirm availability. Sending this form does not confirm a booking.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label="Name"><input name="name" required minLength={2} maxLength={100} className={field} autoComplete="name" /></Field>
        <Field label="Phone number"><input name="phone" type="tel" required minLength={8} maxLength={20} pattern="[+0-9\s\-]{8,20}" className={field} autoComplete="tel" inputMode="tel" /></Field>
        <Field label="Preferred location">
          <select name="location" value={location} onChange={(e) => setLocation(e.target.value)} className={field} required>
            <option value="" disabled>Choose a location</option>
            {LOCATION_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field label="Number of guests">
          <input name="guests" type="number" min={1} max={500} value={guests} onChange={(e) => setGuests(Math.max(1, Math.min(500, Number(e.target.value) || 1)))} className={field} required inputMode="numeric" />
        </Field>
        {showType && (
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-semibold">Camping or cottage</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-px border border-input bg-input">
              {(["Camping", "Cottage"] as const).map((t) => {
                const disabled = t === "Cottage" && !cottageAllowed;
                return (
                  <label key={t} className={`flex min-h-12 cursor-pointer items-center has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sunset justify-center gap-2 text-sm font-semibold transition ${type === t ? "bg-forest text-paper" : "bg-card"} ${disabled ? "cursor-not-allowed opacity-45" : ""}`}>
                    <input type="radio" name="stayType" value={t} checked={type === t} disabled={disabled} onChange={() => setStayType(t)} className="sr-only" />
                    {t}
                  </label>
                );
              })}
            </div>
            {!cottageAllowed && <p className="mt-2 text-xs text-muted-foreground">Cottages are available only at Thuria Camp Ground 1.</p>}
          </fieldset>
        )}
        <Field label="Check-in date"><input name="checkIn" type="date" min={todayISO()} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={field} /></Field>
        <Field label="Check-out date"><input name="checkOut" type="date" min={checkIn || todayISO()} className={field} /></Field>
        <div className="sm:col-span-2">
          <Field label="Message (optional)"><textarea name="message" rows={3} maxLength={1200} className={field} placeholder="Anything we should know — occasion, arrival time, questions…" /></Field>
        </div>
      </div>

      {estimate && (
        <div className="mt-6 flex items-start justify-between gap-4 bg-secondary p-4 text-sm" aria-live="polite">
          <div>
            <p className="font-semibold">Estimated {type.toLowerCase()} price</p>
            <p className="mt-1 text-xs text-muted-foreground">{estimate.note} Food and extras not included.</p>
          </div>
          <p className="shrink-0 font-display text-3xl">{inr(estimate.total)}</p>
        </div>
      )}

      <p className="mt-5 flex gap-2 text-xs leading-relaxed text-muted-foreground">
        <Info size={14} className="mt-0.5 shrink-0" />
        A 50% advance confirms your booking; the remaining 50% is paid before allotment. Prices may vary on special occasions.
      </p>
      {err && <FormError message={err} whatsapp={fallback} />}
      <button disabled={busy} className="btn btn-sunset mt-6 w-full disabled:opacity-50">
        {busy ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
