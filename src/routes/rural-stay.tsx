import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { findProduct, formatINR } from "@/lib/catalog";
import { COTTAGE_INCLUSIONS, COTTAGE_MIN_PERSONS, COTTAGE_PRICE, inr } from "@/lib/camps";
import { IMG } from "@/lib/site";
import { PageHero, Reveal, SectionHead } from "@/components/site/ui";
import { EnquiryBand, WeatherNote } from "@/components/site/camp-sections";

export const Route = createFileRoute("/rural-stay")({
  head: () => ({
    meta: [
      { title: "Rural Stay & Cottages — Near Deomali and Thuria | Rural Camps" },
      {
        name: "description",
        content:
          "Rural Stay Near Deomali from ₹400 per person, and traditional mati / tile cottages at Thuria Camp Ground 1 at ₹500 per person (minimum 7 per room).",
      },
      { property: "og:title", content: "Rural Stay & Cottages — Rural Camps" },
      { property: "og:description", content: "Village cottages near Deomali and mati cottages at Thuria." },
    ],
  }),
  component: Page,
});

function Page() {
  const deomali = findProduct("rural-stay-deomali")!;
  return (
    <>
      <PageHero image={IMG.rural} imageAlt="Tiled-roof rural cottages near Deomali" eyebrow="Rural stay" title="Stay close to nature. Feel close to home.">
        Two separate places to stay — a village stay near Deomali and traditional cottages at Thuria.
      </PageHero>

      {/* Property 1 — Deomali rural stay (existing) */}
      <section className="py-20 md:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal variant="image" className="overflow-hidden md:col-span-7">
            <img src={deomali.image} alt="Tiled-roof village cottages near Deomali under a blue sky" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal delay={100} className="md:col-span-5">
            <p className="eyebrow text-earth">Property 01 · Near Deomali, Koraput</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-5xl">{deomali.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{deomali.summary}</p>
            <ul className="mt-7 space-y-2.5">
              {deomali.facilities!.map((f) => <li key={f} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-earth" />{f}</li>)}
            </ul>
            <p className="mt-7 border-t border-border pt-5">From <span className="font-display text-4xl text-earth">{formatINR(40000)}</span> <span className="text-muted-foreground">per person</span></p>
            <Link to="/camping/$slug" params={{ slug: deomali.slug }} className="btn btn-primary mt-7">View Rural Stay</Link>
          </Reveal>
        </div>
      </section>

      {/* Property 2 — Thuria cottages (new) */}
      <section className="bg-[#f3e3d3]/60 py-20 md:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal variant="image" className="overflow-hidden md:order-2 md:col-span-7">
            <img src="/images/thuria-cottage-warli-art-06.jpg" alt="Mati cottage verandah with Warli wall art at Thuria Camp Ground 1" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal delay={100} className="md:order-1 md:col-span-5">
            <p className="eyebrow text-sunset">Property 02 · Thuria Camp Ground 1</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-5xl">Mati & tile cottages</h2>
            <p className="mt-4 text-lg text-muted-foreground">Traditional mati / tile cottage rooms, alongside tent camping, at Thuria Camp Ground 1.</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {COTTAGE_INCLUSIONS.map((c) => <li key={c} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-sunset" />{c}</li>)}
            </ul>
            <p className="mt-7 border-t border-ink/15 pt-5">
              <span className="font-display text-4xl text-sunset">{inr(COTTAGE_PRICE)}</span> <span className="text-muted-foreground">per person</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Minimum {COTTAGE_MIN_PERSONS} persons per room — full payment for {COTTAGE_MIN_PERSONS} persons ({inr(COTTAGE_MIN_PERSONS * COTTAGE_PRICE)}) is compulsory, even if fewer guests stay. Food not included.
            </p>
            <Link to="/camping/$slug" params={{ slug: "thuria-camp-ground-1" }} className="btn btn-sunset mt-7">View Thuria Camp Ground 1</Link>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-x">
          <SectionHead eyebrow="Good to know" title="Before you stay.">
            A 50% advance confirms a stay and the remaining 50% is paid before allotment. At Thuria, check-in is at 10:30 AM and check-out at 9:30 AM the next day; for the stay near Deomali, our team confirms the details with you when you book.
          </SectionHead>
          <WeatherNote className="mt-10" />
        </div>
      </section>

      <EnquiryBand image="/images/thuria-cottage-night-04.jpg" title="Find your quiet corner of Odisha." />
    </>
  );
}
