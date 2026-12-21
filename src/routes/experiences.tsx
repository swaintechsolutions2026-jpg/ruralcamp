import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { findProduct, upcomingTours } from "@/lib/catalog";
import { CAMP_LOCATIONS, CAMP_PRICE, inr } from "@/lib/camps";
import { IMG } from "@/lib/site";
import { PackageCard, PageHero, Reveal, SectionHead } from "@/components/site/ui";
import { EnquiryBand, TONE } from "@/components/site/camp-sections";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: [
      { title: "Experiences — Tours, Camping & Rural Stays in Koraput | Rural Camps" },
      {
        name: "description",
        content:
          "2-Day Private Koraput Tour from ₹3,000/person, Deomali and Talamali camping from ₹400/person, rural stay near Deomali, Ramachandi beach camping and the Beyond Odisha 3-state adventure.",
      },
      { property: "og:title", content: "Experiences — Rural Camps" },
      { property: "og:description", content: "Private tours, camping, rural stays and a three-state adventure from Koraput." },
    ],
  }),
  component: Page,
});

const GROUPS: { eyebrow: string; title: string; text: string; items: [string, string][] }[] = [
  {
    eyebrow: "Guided journeys",
    title: "Tours & packages",
    text: "Private trips around Koraput and a longer journey across three states.",
    items: [["koraput-2-day-private", "2 days / 1 night"], ["three-state-adventure", "3 nights / 4 days"]],
  },
  {
    eyebrow: "Camps & stays",
    title: "Camping & rural stays",
    text: "Hilltop and valley camps, a village stay near Deomali and beach camping by the Marine Drive.",
    items: [["deomali-camping", "Hilltop camping"], ["talamali-valley-camping", "Valley camping"], ["rural-stay-deomali", "Rural stay"], ["ramachandi-camping", "Beach camping"]],
  },
];

function Page() {
  const upcoming = upcomingTours();
  return (
    <>
      <PageHero image={IMG.koraputRoad} imageAlt="Valley road through the green Koraput hills" eyebrow="Our experiences" title="Travel your way.">
        Guided tours, camps under the stars and village stays — from Koraput and beyond.
      </PageHero>

      {GROUPS.map((g, gi) => (
        <section key={g.title} className={`py-20 md:py-28 ${gi % 2 ? "bg-beige" : ""}`}>
          <div className="container-x">
            <SectionHead eyebrow={g.eyebrow} title={g.title}>{g.text}</SectionHead>
            <div className={`mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 ${g.items.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-2 lg:max-w-5xl"}`}>
              {g.items.map(([slug, label], i) => <PackageCard key={slug} product={findProduct(slug)!} label={label} index={i} />)}
            </div>
          </div>
        </section>
      ))}

      {/* New camping locations */}
      <section className="bg-forest py-20 text-forest-foreground md:py-28">
        <div className="container-x">
          <SectionHead light eyebrow="New camping locations" title="Thuria & Rani Duduma.">
            Three independent camping destinations — camping {inr(CAMP_PRICE)} per person, GST included.
          </SectionHead>
          <div className="mt-12 grid gap-px bg-forest-foreground/15 md:grid-cols-3">
            {CAMP_LOCATIONS.map((l, i) => (
              <Reveal key={l.slug} delay={i * 90} className="bg-forest">
                <Link to="/camping/$slug" params={{ slug: l.slug }} className="group flex h-full flex-col p-7 transition hover:bg-forest-foreground/5">
                  <span className="flex items-center gap-3"><span className={`h-2 w-2 rounded-full ${TONE[l.tone].bg} ring-2 ring-forest-foreground/30`} /><span className="eyebrow text-[0.6rem] text-gold">{l.experience}</span></span>
                  <span className="mt-6 font-display text-3xl">{l.name}</span>
                  <span className="mt-2 text-sm text-forest-foreground/70">{l.distanceNote ?? l.place}</span>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Group departures */}
      <section className="py-20 md:py-28">
        <div className="container-x grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <SectionHead eyebrow="Group departures" title="Travel with fellow explorers.">
            Scheduled Standard and Deluxe group tours to Koraput, with train, hotel, meals, guide and sightseeing handled.
            {upcoming.length === 0 && " New departures are being planned — ask us about the next one."}
          </SectionHead>
          <Reveal className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <Link to="/upcoming-tours" className="btn btn-primary">{upcoming.length ? `${upcoming.length} upcoming departure${upcoming.length > 1 ? "s" : ""}` : "Group tours"}</Link>
            <Link to="/private-tours" className="btn btn-ghost">Private tours</Link>
          </Reveal>
        </div>
      </section>

      <EnquiryBand image={IMG.deomali} title="Tell us how you'd like to travel." />
    </>
  );
}
