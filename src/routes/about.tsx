import { createFileRoute, Link } from "@tanstack/react-router";
import { IMG } from "@/lib/site";
import { PageHero, CheckList, Reveal } from "@/components/site/ui";
import { EnquiryBand } from "@/components/site/camp-sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Rural Camps — Odisha Camping & Tour Operator" },
      { name: "description", content: "Rural Camps is a Bhubaneswar-based camping, rural stay and tour operator focused on Koraput and beyond." },
      { property: "og:title", content: "About Rural Camps" },
      { property: "og:description", content: "Let's Camp, Let's Explore! Who we are and how we travel." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero image="/images/thuria-cottage-valley-05.jpg" mobileImage="/images/thuria-cottage-twilight-01.jpg" imageAlt="Rural Camps cottages at dusk in the Thuria valley" eyebrow="About us" title="Let's Camp, Let's Explore!" />
      <section className="container-x grid gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="font-display text-3xl leading-snug text-ink md:text-4xl">Real nature. Authentic stays. Memorable camping experiences.</p>
          <p>Rural Camps is an Odisha-based camping, rural accommodation and tour business, part of the same family as Adventure Holiday.</p>
          <p>We run group departures and private trips across Koraput — Deomali, Talamali, Duduma, Gupteswar and more — alongside camps in Deomali, Talamali Valley and Ramachandi near the Puri–Konark Marine Drive.</p>
          <p>Our longer journeys extend into Andhra Pradesh and Chhattisgarh. Wherever we go, the idea is the same: less network, more connection.</p>
          <p>Our newest camping locations are at Thuria — Camp Ground 1 with mati cottages and Camp Ground 2 for pure camping — and at Rani Duduma, about 25 km away.</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow mb-6 text-sunset">Why Rural Camps</p>
          <CheckList items={["Local guided experiences", "Packages for different group sizes", "Camping and rural accommodation", "Guided sightseeing", "Transport options", "Real travel experiences", "Dedicated camp caretaker", "Custom experiences and events"]} />
          <Link to="/contact" className="btn btn-primary mt-8">Talk to us</Link>
        </Reveal>
      </section>
      <EnquiryBand image={IMG.rural} />
    </>
  );
}
