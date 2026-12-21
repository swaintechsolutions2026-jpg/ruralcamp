import { createFileRoute, Link } from "@tanstack/react-router";
import { findProduct } from "@/lib/catalog";
import { CAMP_LOCATIONS, CAMP_PRICE, inr } from "@/lib/camps";
import { PackageCard, PageHero, Reveal, SectionHead } from "@/components/site/ui";
import {
  BookingSection,
  EnquiryBand,
  FacilitiesSection,
  FaqSection,
  FoodSection,
  GuidelinesSection,
  LocationsShowcase,
  PricingSection,
  TONE,
} from "@/components/site/camp-sections";

export const Route = createFileRoute("/camping/")({
  head: () => ({
    meta: [
      { title: "Camping Locations — Thuria & Rani Duduma, Odisha | Rural Camps" },
      {
        name: "description",
        content:
          "Thuria Camp Ground 1 (cottage + camping), Thuria Camp Ground 2 (pure camping) and Rani Duduma (nature camping). ₹500/person camping, GST included. Food, facilities, booking and guest guidelines.",
      },
      { property: "og:title", content: "Camping Locations — Rural Camps" },
      { property: "og:description", content: "Three independent camping destinations in Odisha, from ₹500 per person." },
    ],
  }),
  component: Page,
});

const JUMP = [
  ["Locations", "locations"],
  ["Pricing", "pricing"],
  ["Food", "food"],
  ["Facilities", "facilities"],
  ["Booking", "booking"],
  ["Guidelines", "guidelines"],
  ["FAQ", "faq"],
] as const;

function Page() {
  return (
    <>
      <PageHero
        image="/images/rani-duduma-tents-bonfire-03.jpg"
        mobileImage="/images/rani-duduma-tree-lights-05.jpg"
        imageAlt="Tents and a bonfire under the night sky at Rani Duduma"
        eyebrow="Camping locations"
        title="Three camps. Three different nights under the stars."
      >
        Camping from {inr(CAMP_PRICE)} per person, GST included — at Thuria Camp Ground 1, Thuria Camp Ground 2 and Rani Duduma.
      </PageHero>

      {/* Quick-jump bar */}
      <nav aria-label="On this page" className="sticky top-16 z-20 border-b border-border bg-paper/95 backdrop-blur-md md:top-20">
        <ul className="container-x flex gap-1 overflow-x-auto no-scrollbar">
          {JUMP.map(([label, id]) => (
            <li key={id}><a href={`#${id}`} className="eyebrow flex min-h-12 items-center whitespace-nowrap px-3 text-[0.62rem] text-muted-foreground transition hover:text-ink">{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* Location index */}
      <section id="locations" className="scroll-mt-32 py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Discover our camping locations" title="Choose your ground.">
            Each location is a separate destination with its own setting. Thuria Camp Ground 2 is about 100 metres from Ground 1; Rani Duduma is about 25 km from Thuria.
          </SectionHead>
          <Reveal className="mt-10 grid gap-px bg-border sm:grid-cols-3">
            {CAMP_LOCATIONS.map((l) => (
              <a key={l.slug} href={`#loc-${l.slug}`} className="group flex items-center justify-between gap-4 bg-paper p-5 transition hover:bg-beige">
                <span>
                  <span className={`font-display text-3xl ${TONE[l.tone].text}`}>{l.number}</span>
                  <span className="mt-1 block font-semibold">{l.name}</span>
                  <span className="text-sm text-muted-foreground">{l.experience}</span>
                </span>
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${TONE[l.tone].bg}`} />
              </a>
            ))}
          </Reveal>
          <div className="mt-20 md:mt-28">
            <LocationsShowcase />
          </div>
        </div>
      </section>

      <PricingSection />
      <FoodSection />
      <FacilitiesSection />
      <BookingSection />
      <GuidelinesSection />
      <FaqSection />

      {/* Existing camps & stays */}
      <section className="bg-beige py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="More camps & stays" title="Also from Rural Camps.">
            Our other camping and stay experiences, with their own prices and details.
          </SectionHead>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {["deomali-camping", "talamali-valley-camping", "rural-stay-deomali", "ramachandi-camping"].map((s, i) => (
              <PackageCard key={s} product={findProduct(s)!} index={i} />
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/contact" hash="enquire" className="btn btn-primary">Plan a custom camp — birthdays, couples & groups</Link>
          </Reveal>
        </div>
      </section>

      <EnquiryBand image="/images/thuria-cottage-night-02.jpg" title="Ready for a night under the stars?" />
    </>
  );
}
