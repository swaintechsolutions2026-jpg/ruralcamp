import { createFileRoute, Link } from "@tanstack/react-router";
import { DESTINATIONS } from "@/lib/catalog";
import { IMG } from "@/lib/site";
import { PageHero, Reveal } from "@/components/site/ui";
import { EnquiryBand } from "@/components/site/camp-sections";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Koraput Destinations — Deomali, Duduma, Gupteswar & more | Rural Camps" },
      { name: "description", content: "Explore Deomali Hill Top, Talamali Valley, Duduma Waterfall, Gupteswar Cave Temple, Kolab Dam and Sabara Srikhetra." },
      { property: "og:title", content: "Discover Koraput — Rural Camps" },
      { property: "og:description", content: "The hills, waterfalls and temples of Koraput, Odisha." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero image={IMG.duduma} imageAlt="Duduma Waterfall falling through granite walls" eyebrow="Discover Koraput" title="Where the hills meet the clouds.">
        The hills, waterfalls, cave temples and valley roads of Koraput, Odisha.
      </PageHero>
      <section className="container-x space-y-20 py-20 md:space-y-32 md:py-28">
        {DESTINATIONS.map((d, i) => (
          <article key={d.name} className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
            <Reveal variant="image" className={`overflow-hidden md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <img src={d.image} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </Reveal>
            <Reveal delay={100} className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
              <p className="font-display text-6xl leading-none text-sunset/80">{String(i + 1).padStart(2, "0")}</p>
              <p className="eyebrow mt-5 text-muted-foreground">Koraput, Odisha</p>
              <h2 className="mt-3 text-4xl md:text-5xl">{d.name}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{d.note}.</p>
            </Reveal>
          </article>
        ))}
      </section>

      <section className="bg-beige py-20 md:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="eyebrow text-sunset">Beyond Odisha · 3 nights / 4 days</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-6xl">Koraput, Araku Valley & Borra Caves, Chitrakoot and Tirathgarh Falls.</h2>
            <p className="mt-5 text-lg text-muted-foreground">Our three-state journey through Odisha, Andhra Pradesh and Chhattisgarh.</p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-start">
            <Link to="/private-tours/$slug" params={{ slug: "three-state-adventure" }} className="btn btn-primary">See the Beyond Odisha itinerary</Link>
            <Link to="/private-tours" className="btn btn-ghost">Tours that visit these places</Link>
          </Reveal>
        </div>
      </section>

      <EnquiryBand image={IMG.koraputRoad} />
    </>
  );
}
