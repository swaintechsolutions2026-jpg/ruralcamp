import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  CalendarHeart,
  Car,
  CloudRain,
  Droplets,
  Flame,
  Info,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  ShowerHead,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  BOOKING_POLICY,
  BOOKING_STEPS,
  CAMP_LOCATIONS,
  CAMP_PRICE,
  COMMON_FACILITIES,
  COTTAGE_INCLUSIONS,
  COTTAGE_MIN_PERSONS,
  COTTAGE_PRICE,
  EXTRA_CHARGES,
  FAQ_GROUPS,
  GUEST_RULES,
  GUEST_TIMINGS,
  SPECIAL_DATES,
  SPECIAL_DATES_NOTE,
  UTENSIL_VARIATION,
  WEATHER_POLICY,
  inr,
  type CampLocation,
  type FacilityKey,
  type FaqGroup,
} from "@/lib/camps";
import { CONTACT, whatsappLink } from "@/lib/site";
import { Reveal, SectionHead } from "./ui";

export const FACILITY_ICON: Record<FacilityKey, ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  water: Droplets,
  power: Lightbulb,
  washroom: ShowerHead,
  bonfire: Flame,
  caretaker: UserRound,
  parking: Car,
};

export const TONE = {
  sunset: { text: "text-sunset", bg: "bg-sunset", border: "border-sunset", soft: "bg-[#f3e3d3]" },
  forest: { text: "text-forest", bg: "bg-forest", border: "border-forest", soft: "bg-[#dfe6dc]" },
  olive: { text: "text-olive", bg: "bg-olive", border: "border-olive", soft: "bg-[#e5e3d0]" },
} as const;

/* ------------------------------------------------------------------------------------------------
 * Three locations — each shown as an independent destination with its own colour and layout side
 * ---------------------------------------------------------------------------------------------- */
export function LocationsShowcase() {
  return (
    <div className="space-y-20 md:space-y-32">
      {CAMP_LOCATIONS.map((l, i) => (
        <LocationFeature key={l.slug} location={l} flip={i % 2 === 1} />
      ))}
    </div>
  );
}

function LocationFeature({ location: l, flip }: { location: CampLocation; flip: boolean }) {
  const t = TONE[l.tone];
  return (
    <article id={`loc-${l.slug}`} className="grid scroll-mt-36 items-center gap-8 md:grid-cols-12 md:gap-10">
      <Reveal variant="image" className={`relative md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <Link to="/camping/$slug" params={{ slug: l.slug }} className="group block overflow-hidden" aria-label={`View ${l.name}`}>
          <picture>
            {l.heroMobile && <source media="(max-width: 767px)" srcSet={l.heroMobile} />}
            <img src={l.hero} alt={l.heroAlt} loading="lazy" className="img-zoom aspect-[4/5] w-full object-cover sm:aspect-[16/11]" />
          </picture>
        </Link>
        <span className={`eyebrow absolute top-0 ${flip ? "right-0" : "left-0"} ${t.bg} px-4 py-2.5 text-[0.62rem] text-white`}>
          {l.experience}
        </span>
      </Reveal>
      <Reveal delay={120} className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <p className={`font-display text-6xl leading-none md:text-7xl ${t.text} opacity-90`}>{l.number}</p>
        <p className="eyebrow mt-5 text-muted-foreground">Location {l.number} · {l.experience}</p>
        <h3 className="mt-3 text-4xl leading-[1.05] md:text-5xl">{l.name}</h3>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <MapPin size={15} className={t.text} /> {l.place}
          {l.distanceNote && <span className="before:mr-2 before:content-['·']">{l.distanceNote}</span>}
        </p>
        <p className="mt-5 leading-relaxed text-foreground/80">{l.intro}</p>

        <dl className="mt-7 grid grid-cols-2 border-y border-border">
          <div className="py-4 pr-4">
            <dt className="eyebrow text-[0.6rem] text-muted-foreground">Camping</dt>
            <dd className="mt-1"><span className="font-display text-3xl">{inr(CAMP_PRICE)}</span><span className="text-sm text-muted-foreground"> /person</span></dd>
            <dd className="text-xs text-muted-foreground">GST included</dd>
          </div>
          {l.hasCottage ? (
            <div className="border-l border-border py-4 pl-4">
              <dt className="eyebrow text-[0.6rem] text-muted-foreground">Cottage</dt>
              <dd className="mt-1"><span className="font-display text-3xl">{inr(COTTAGE_PRICE)}</span><span className="text-sm text-muted-foreground"> /person</span></dd>
              <dd className="text-xs text-muted-foreground">Min. {COTTAGE_MIN_PERSONS} persons per room</dd>
            </div>
          ) : (
            <div className="border-l border-border py-4 pl-4">
              <dt className="eyebrow text-[0.6rem] text-muted-foreground">Stay type</dt>
              <dd className="mt-1 font-display text-2xl">Camping only</dd>
              <dd className="text-xs text-muted-foreground">{l.slug === "rani-duduma" ? "On-site kitchen / hotel" : "Food from a dhaba ~1 km away"}</dd>
            </div>
          )}
        </dl>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm" aria-label={`Facilities at ${l.name}`}>
          {COMMON_FACILITIES.map((f) => {
            const I = FACILITY_ICON[f.key];
            return (
              <li key={f.key} className="flex items-center gap-2.5"><I size={16} className={t.text} strokeWidth={1.6} />{f.label}</li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/camping/$slug" params={{ slug: l.slug }} className="btn btn-primary">Explore {l.shortName} <ArrowRight size={16} /></Link>
          <Link to="/contact" hash="enquire" search={{ location: l.slug }} className="btn btn-ghost">Enquire</Link>
        </div>
      </Reveal>
    </article>
  );
}

/** Compact three-up cards for the homepage. */
export function LocationCards() {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
      {CAMP_LOCATIONS.map((l, i) => {
        const t = TONE[l.tone];
        return (
          <Reveal key={l.slug} delay={i * 110} className="w-[84%] shrink-0 snap-start sm:w-[60%] md:w-auto">
            <Link to="/camping/$slug" params={{ slug: l.slug }} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                <img src={l.heroMobile ?? l.hero} alt={l.heroAlt} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-card-overlay" />
                <span className={`eyebrow absolute left-0 top-5 ${t.bg} px-3 py-2 text-[0.6rem] text-white`}>{l.experience}</span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-forest-foreground">
                  <p className="font-display text-5xl leading-none text-forest-foreground/90">{l.number}</p>
                  <h3 className="mt-3 text-3xl leading-tight">{l.name}</h3>
                  <p className="mt-1 text-sm text-forest-foreground/75">{l.distanceNote ?? l.place}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-border py-4">
                <p className="text-sm">
                  Camping <span className="font-display text-xl">{inr(CAMP_PRICE)}</span><span className="text-muted-foreground">/person</span>
                  {l.hasCottage && <span className="text-muted-foreground"> · Cottages too</span>}
                </p>
                <ArrowRight size={18} className={`${t.text} transition group-hover:translate-x-1`} />
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Pricing
 * ---------------------------------------------------------------------------------------------- */
export function PricingSection({ id = "pricing" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 bg-beige py-20 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Pricing" title="Simple, honest pricing.">
          One camping rate across all three locations, a cottage option at Thuria Camp Ground 1, and clearly separate extras.
        </SectionHead>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-2">
          <Reveal className="bg-paper p-7 md:p-10">
            <p className="eyebrow text-sunset">Camping · all three locations</p>
            <p className="mt-5 font-display text-6xl leading-none md:text-7xl">{inr(CAMP_PRICE)}</p>
            <p className="mt-2 text-muted-foreground">per person · <strong className="font-semibold text-foreground">GST included</strong></p>
            <div className="mt-7 border-t border-border pt-5">
              <p className="eyebrow text-[0.6rem] text-muted-foreground">Examples</p>
              <ul className="mt-3 space-y-2">
                {[2, 3].map((n) => (
                  <li key={n} className="flex justify-between border-b border-dashed border-border pb-2 text-sm">
                    <span>{n} persons</span><span className="font-semibold">{inr(n * CAMP_PRICE)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">Camp availability and allotment are subject to availability.</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="bg-paper p-7 md:p-10">
            <p className="eyebrow text-sunset">Cottage · Thuria Camp Ground 1</p>
            <p className="mt-5 font-display text-6xl leading-none md:text-7xl">{inr(COTTAGE_PRICE)}</p>
            <p className="mt-2 text-muted-foreground">per person · minimum {COTTAGE_MIN_PERSONS} persons per room</p>
            <div className="mt-7 border-t border-border pt-5">
              <p className="flex gap-2 text-sm">
                <Info size={16} className="mt-0.5 shrink-0 text-sunset" />
                <span>Full payment for {COTTAGE_MIN_PERSONS} persons ({inr(COTTAGE_MIN_PERSONS * COTTAGE_PRICE)} per room) is compulsory, even if fewer than {COTTAGE_MIN_PERSONS} guests stay.</span>
              </p>
              <p className="eyebrow mt-5 text-[0.6rem] text-muted-foreground">Each cottage room includes</p>
              <p className="mt-2 text-sm leading-relaxed">{COTTAGE_INCLUSIONS.join(" · ")}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h3 className="text-3xl md:text-4xl">Additional charges</h3>
            <p className="mt-2 text-sm text-muted-foreground">Charged separately — not included in camping or cottage prices.</p>
            <table className="mt-6 w-full text-left text-sm">
              <thead>
                <tr className="eyebrow border-b border-ink/25 text-[0.6rem] text-muted-foreground">
                  <th scope="col" className="py-3 font-bold">Service</th>
                  <th scope="col" className="py-3 text-right font-bold">Price</th>
                </tr>
              </thead>
              <tbody>
                {EXTRA_CHARGES.map((e) => (
                  <tr key={e.service} className="border-b border-border">
                    <td className="py-4 pr-4"><span className="font-semibold">{e.service}</span><span className="block text-xs text-muted-foreground">{e.unit}</span></td>
                    <td className="py-4 text-right font-display text-2xl">{e.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted-foreground">{UTENSIL_VARIATION} Extras are provided only after payment.</p>
          </Reveal>
          <SpecialDatesNote />
        </div>
      </div>
    </section>
  );
}

export function SpecialDatesNote() {
  return (
    <Reveal delay={120} className="self-start border-l-2 border-sunset bg-paper p-7">
      <CalendarHeart className="text-sunset" strokeWidth={1.5} />
      <p className="mt-4 font-display text-2xl">{SPECIAL_DATES_NOTE}</p>
      <p className="mt-3 text-sm text-muted-foreground">Special dates and peak periods may include:</p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {SPECIAL_DATES.map((d) => <li key={d} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sunset" />{d}</li>)}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">We confirm the price with you before you pay.</p>
    </Reveal>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Food & self-cooking
 * ---------------------------------------------------------------------------------------------- */
export function FoodSection() {
  return (
    <section id="food" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Food & self-cooking" title="Bring your appetite. Or your own pot.">
          <strong className="font-semibold text-foreground">Food is not included</strong> in camping or cottage pricing. Here is how meals work at each location.
        </SectionHead>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          <Reveal className="bg-paper p-7 md:p-9">
            <UtensilsCrossed className="text-forest" strokeWidth={1.5} />
            <h3 className="mt-5 text-2xl">Thuria — both camp grounds</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
              <li>A dhaba / hotel is about 1 km away.</li>
              <li>Place your food order and staff can arrange to bring it after the order.</li>
              <li>Online food delivery is not available.</li>
            </ul>
          </Reveal>
          <Reveal delay={90} className="bg-paper p-7 md:p-9">
            <UtensilsCrossed className="text-olive" strokeWidth={1.5} />
            <h3 className="mt-5 text-2xl">Rani Duduma</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
              <li>An on-site kitchen / hotel is available.</li>
              <li>Guests pay the kitchen / hotel directly.</li>
            </ul>
          </Reveal>
          <Reveal delay={180} className="bg-paper p-7 md:p-9">
            <Flame className="text-sunset" strokeWidth={1.5} />
            <h3 className="mt-5 text-2xl">Self-cooking allowed</h3>
            <p className="mt-4 text-sm leading-relaxed text-foreground/80">At Thuria and Rani Duduma, bring your own food, cooking ingredients and personal items.</p>
            <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
              <li className="flex justify-between"><span>Cooking gas</span><span className="font-semibold">₹200/kg</span></li>
              <li className="flex justify-between"><span>Utensils</span><span className="font-semibold">about ₹500</span></li>
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">{UTENSIL_VARIATION}</p>
          </Reveal>
        </div>
        <Reveal as="p" className="mt-6 max-w-3xl text-sm text-muted-foreground">
          Food and other third-party services are paid separately to the respective provider and are not part of Rural Camps package pricing.
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Common facilities
 * ---------------------------------------------------------------------------------------------- */
export function FacilitiesSection() {
  return (
    <section id="facilities" className="scroll-mt-20 bg-forest py-20 text-forest-foreground md:py-28">
      <div className="container-x">
        <SectionHead light eyebrow="Common facilities" title="Confirmed at all three locations.">
          Thuria Camp Ground 1, Thuria Camp Ground 2 and Rani Duduma.
        </SectionHead>
        <ul className="mt-12 grid grid-cols-2 gap-px bg-forest-foreground/12 md:grid-cols-3 lg:grid-cols-6">
          {COMMON_FACILITIES.map((f, i) => {
            const I = FACILITY_ICON[f.key];
            return (
              <Reveal as="li" key={f.key} delay={i * 60} className="flex flex-col gap-6 bg-forest p-6 md:p-7">
                <I size={28} strokeWidth={1.3} className="text-gold" />
                <span className="text-[0.95rem] font-medium leading-snug">{f.label}</span>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-8 flex max-w-3xl gap-3 text-sm text-forest-foreground/75">
          <BedDouble size={18} className="mt-0.5 shrink-0 text-gold" />
          <p>A personal bathroom, personal balcony and hot water come only with the cottages at Thuria Camp Ground 1 — they are not common facilities at the camping grounds.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Booking & payment
 * ---------------------------------------------------------------------------------------------- */
export function BookingSection() {
  return (
    <section id="booking" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <SectionHead eyebrow="Booking & payment" title="How booking works.">
            Clear and simple — nothing is confirmed until we've checked availability with you.
          </SectionHead>
          <Reveal className="mt-8 space-y-3">
            {BOOKING_POLICY.map((p) => (
              <p key={p} className="border-l-2 border-sunset pl-4 text-[0.95rem] leading-relaxed">{p}</p>
            ))}
          </Reveal>
        </div>
        <ol className="grid gap-px self-start bg-border sm:grid-cols-2">
          {BOOKING_STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 90} className="bg-paper p-6 md:p-7">
              <span className="font-display text-4xl text-sunset/80">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Guest guidelines + weather
 * ---------------------------------------------------------------------------------------------- */
export function GuidelinesSection() {
  return (
    <section id="guidelines" className="scroll-mt-20 bg-sand/60 py-20 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Guest guidelines" title="A peaceful camp for everyone.">
          A few simple guidelines so every group can enjoy the quiet, the stars and the bonfire.
        </SectionHead>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="text-2xl">Timings</h3>
            <table className="mt-4 w-full text-left text-sm">
              <tbody>
                {GUEST_TIMINGS.map((t) => (
                  <tr key={t.policy} className="border-b border-ink/12">
                    <th scope="row" className="py-4 pr-4 font-medium">{t.policy}</th>
                    <td className="py-4 text-right font-display text-xl">{t.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-2xl">House guidelines</h3>
            <ul className="mt-4 space-y-3.5 text-[0.95rem] leading-relaxed">
              {GUEST_RULES.map((r) => (
                <li key={r} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />{r}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <WeatherNote className="mt-14" />
      </div>
    </section>
  );
}

export function WeatherNote({ className = "" }: { className?: string }) {
  return (
    <Reveal className={`flex flex-col gap-5 border border-ink/15 bg-paper p-7 sm:flex-row sm:items-center md:p-8 ${className}`}>
      <CloudRain size={32} strokeWidth={1.3} className="shrink-0 text-forest" />
      <div className="flex-1">
        <p className="eyebrow text-[0.62rem] text-muted-foreground">Weather & cancellation</p>
        <p className="mt-2 font-display text-xl leading-snug md:text-2xl">{WEATHER_POLICY}</p>
      </div>
      <a href={CONTACT.tel} className="btn btn-ghost shrink-0"><Phone size={15} /> {CONTACT.phone}</a>
    </Reveal>
  );
}

/* ------------------------------------------------------------------------------------------------
 * FAQ
 * ---------------------------------------------------------------------------------------------- */
export function FaqSection({ groups = FAQ_GROUPS, title = "Questions, answered.", id = "faq" }: { groups?: FaqGroup[]; title?: string; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="Good to know" title={title}>
            Can't find your answer? Call or WhatsApp us on {CONTACT.phone}.
          </SectionHead>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary"><MessageCircle size={16} /> WhatsApp us</a>
          </Reveal>
        </div>
        <div className="space-y-12">
          {groups.map((g) => (
            <Reveal key={g.title}>
              <h3 className="eyebrow text-sunset">{g.title}</h3>
              <div className="mt-3 divide-y divide-border border-y border-border">
                {g.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="relative h-4 w-4 shrink-0">
                        <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                        <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="pb-5 pr-10 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Closing CTA band
 * ---------------------------------------------------------------------------------------------- */
export function EnquiryBand({ image, title = "Your next story begins in Koraput." }: { image: string; title?: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-deep text-forest-foreground">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-forest-deep/50" />
      <div className="container-x relative py-28 text-center md:py-40">
        <Reveal as="p" className="eyebrow text-gold">Let's Camp, Let's Explore!</Reveal>
        <Reveal as="h2" delay={80} className="mx-auto mt-5 max-w-4xl text-[2.6rem] leading-[1.03] md:text-7xl">{title}</Reveal>
        <Reveal delay={160} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact" hash="enquire" className="btn btn-sunset">Plan Your Trip</Link>
          <a href={CONTACT.tel} className="btn btn-ghost-light"><Phone size={16} /> Call Now</a>
          <a href={whatsappLink("Hi Rural Camps, I'd like to plan a camping trip.")} target="_blank" rel="noreferrer" className="btn btn-ghost-light"><MessageCircle size={16} /> WhatsApp Enquiry</a>
        </Reveal>
      </div>
    </section>
  );
}
