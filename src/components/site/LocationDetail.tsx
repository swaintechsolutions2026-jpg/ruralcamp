import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import {
  BOOKING_POLICY,
  CAMP_LOCATIONS,
  CAMP_PRICE,
  COMMON_FACILITIES,
  COTTAGE_INCLUSIONS,
  COTTAGE_MIN_PERSONS,
  COTTAGE_PRICE,
  EXTRA_CHARGES,
  GUEST_RULES,
  GUEST_TIMINGS,
  UTENSIL_VARIATION,
  inr,
  type CampLocation,
} from "@/lib/camps";
import { PageHero, Reveal } from "./ui";
import { FACILITY_ICON, SpecialDatesNote, TONE, WeatherNote } from "./camp-sections";
import { CampEnquiryForm } from "./forms";

export function LocationDetail({ location: l }: { location: CampLocation }) {
  const t = TONE[l.tone];
  const idx = CAMP_LOCATIONS.findIndex((x) => x.slug === l.slug);
  const next = CAMP_LOCATIONS[(idx + 1) % CAMP_LOCATIONS.length]!;
  const [lead, ...rest] = l.gallery;

  return (
    <>
      <PageHero image={l.hero} mobileImage={l.heroMobile} imageAlt={l.heroAlt} eyebrow={`Location ${l.number} · ${l.experience}`} title={l.name}>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <MapPin size={16} className="text-gold" /> {l.place}
          {l.distanceNote && <span className="text-forest-foreground/70">· {l.distanceNote}</span>}
        </span>
      </PageHero>

      <div className={`h-1.5 ${t.bg}`} aria-hidden />

      <div className="container-x grid gap-14 py-16 lg:grid-cols-[1.45fr_1fr] lg:gap-16 lg:py-24">
        <div className="min-w-0 space-y-16">
          <Reveal>
            <Link to="/camping" className="eyebrow inline-flex min-h-11 items-center gap-2 text-[0.62rem] text-muted-foreground hover:text-ink"><ArrowLeft size={14} /> All camping locations</Link>
            <p className="mt-4 font-display text-2xl leading-snug md:text-[2rem]">{l.intro}</p>
          </Reveal>

          {/* Gallery */}
          {lead && (
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <Reveal variant="image" className={`overflow-hidden ${rest.length ? "col-span-2" : "col-span-2"}`}>
                <img src={lead.src} alt={lead.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              </Reveal>
              {rest.slice(0, 4).map((g, i) => (
                <Reveal key={g.src} variant="image" delay={i * 60} className="overflow-hidden">
                  <img src={g.src} alt={g.alt} loading="lazy" className="aspect-square w-full object-cover" />
                </Reveal>
              ))}
            </div>
          )}
          {rest.length === 0 && (
            <p className="-mt-10 text-sm text-muted-foreground">More photos of this location are coming soon.</p>
          )}

          {/* Prices */}
          <Reveal>
            <h2 className="text-3xl md:text-4xl">Prices</h2>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              <li className="flex items-baseline justify-between gap-4 py-5">
                <span><span className="font-semibold">Camping</span><span className="block text-sm text-muted-foreground">Per person · GST included · subject to availability</span></span>
                <span className="shrink-0 font-display text-3xl">{inr(CAMP_PRICE)}</span>
              </li>
              {l.hasCottage && (
                <li className="flex items-baseline justify-between gap-4 py-5">
                  <span>
                    <span className="font-semibold">Cottage</span>
                    <span className="block text-sm text-muted-foreground">Per person · minimum {COTTAGE_MIN_PERSONS} persons per room. Full payment for {COTTAGE_MIN_PERSONS} persons ({inr(COTTAGE_MIN_PERSONS * COTTAGE_PRICE)}) is compulsory.</span>
                  </span>
                  <span className="shrink-0 font-display text-3xl">{inr(COTTAGE_PRICE)}</span>
                </li>
              )}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">Examples: 2 persons camping {inr(2 * CAMP_PRICE)} · 3 persons camping {inr(3 * CAMP_PRICE)}.</p>
          </Reveal>

          {/* Facilities */}
          <div className={`grid gap-12 ${l.hasCottage ? "sm:grid-cols-2" : ""}`}>
            <Reveal>
              <h2 className="text-3xl">Facilities</h2>
              <ul className="mt-6 space-y-3.5">
                <li className="flex items-center gap-3"><Check size={18} className={t.text} /> Camping accommodation</li>
                {COMMON_FACILITIES.map((f) => {
                  const I = FACILITY_ICON[f.key];
                  return <li key={f.key} className="flex items-center gap-3"><I size={18} strokeWidth={1.6} className={t.text} />{f.label}</li>;
                })}
              </ul>
            </Reveal>
            {l.hasCottage && (
              <Reveal delay={100} className={`${t.soft} p-6 md:p-7`}>
                <h2 className="text-3xl">Cottage inclusions</h2>
                <p className="mt-1 text-sm text-muted-foreground">Traditional mati / tile cottage rooms</p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                  {COTTAGE_INCLUSIONS.map((c) => <li key={c} className="flex items-center gap-2"><Check size={15} className={t.text} />{c}</li>)}
                </ul>
              </Reveal>
            )}
          </div>

          {/* Food */}
          <Reveal>
            <h2 className="text-3xl">Food</h2>
            <p className="mt-2 text-sm font-semibold">Food is not included in the {l.hasCottage ? "camping or cottage" : "camping"} price.</p>
            <ul className="mt-5 space-y-3">
              {l.food.map((f) => <li key={f} className="flex gap-3 leading-relaxed"><span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.bg}`} />{f}</li>)}
              <li className="flex gap-3 leading-relaxed"><span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.bg}`} />You can bring your own food, cooking ingredients and personal items.</li>
            </ul>
          </Reveal>

          {/* Extras */}
          <Reveal>
            <h2 className="text-3xl">Additional charges</h2>
            <p className="mt-2 text-sm text-muted-foreground">Charged separately and provided only after payment.</p>
            <ul className="mt-5 divide-y divide-border border-y border-border text-sm">
              {EXTRA_CHARGES.map((e) => (
                <li key={e.service} className="flex justify-between gap-4 py-3.5">
                  <span><span className="font-semibold">{e.service}</span> <span className="text-muted-foreground">· {e.unit}</span></span>
                  <span className="shrink-0 font-semibold">{e.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">{UTENSIL_VARIATION}</p>
          </Reveal>

          {/* Timings & guidelines */}
          <div className="grid gap-12 sm:grid-cols-2">
            <Reveal>
              <h2 className="text-3xl">Timings</h2>
              <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
                {GUEST_TIMINGS.map((g) => (
                  <div key={g.policy} className="flex justify-between gap-4 py-3"><dt>{g.policy}</dt><dd className="text-right font-semibold">{g.time}</dd></div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-3xl">Booking</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                {BOOKING_POLICY.map((b) => <li key={b} className={`border-l-2 ${t.border} pl-3`}>{b}</li>)}
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <h2 className="text-3xl">Guest guidelines</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem] leading-relaxed text-foreground/85">
              {GUEST_RULES.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-earth" />{r}</li>)}
            </ul>
          </Reveal>

          <WeatherNote />
          <SpecialDatesNote />
        </div>

        <aside id="enquire" className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
          <CampEnquiryForm defaultLocation={l.slug} title={`Enquire about ${l.shortName}`} />
        </aside>
      </div>

      {/* Next location */}
      <Link to="/camping/$slug" params={{ slug: next.slug }} className="group relative block overflow-hidden bg-forest-deep text-forest-foreground">
        <img src={next.hero} alt="" loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="container-x relative flex items-end justify-between gap-6 py-20 md:py-28">
          <div>
            <p className="eyebrow text-gold">Next location · {next.number}</p>
            <p className="mt-3 font-display text-4xl md:text-6xl">{next.name}</p>
            <p className="mt-2 text-forest-foreground/75">{next.experience}</p>
          </div>
          <ArrowRight size={36} strokeWidth={1.2} className="shrink-0 transition group-hover:translate-x-2" />
        </div>
      </Link>
    </>
  );
}
