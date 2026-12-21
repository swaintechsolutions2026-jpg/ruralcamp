import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bus, Compass, HeartHandshake, Map, PartyPopper, Play, Tent, UserRound, Users } from "lucide-react";
import { DESTINATIONS, findProduct, formatINR } from "@/lib/catalog";
import { CAMP_PRICE, COTTAGE_MIN_PERSONS, COTTAGE_PRICE, FAQ_GROUPS, inr } from "@/lib/camps";
import { GALLERY, GALLERY_VIDEOS } from "@/lib/gallery-data";
import { IMG } from "@/lib/site";
import { Hero } from "@/components/site/Hero";
import { PackageCard, Reveal, SectionHead } from "@/components/site/ui";
import { BookingSection, EnquiryBand, FaqSection, LocationCards } from "@/components/site/camp-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rural Camps — Explore the Real Odisha | Camping in Koraput" },
      {
        name: "description",
        content:
          "Camp beyond the ordinary in Koraput, Odisha. Camping at Thuria and Rani Duduma from ₹500/person (GST incl.), mati cottages, rural stays and guided tours.",
      },
      { property: "og:title", content: "Rural Camps — Explore the Real Odisha" },
      { property: "og:description", content: "Camping, cottages, rural stays and guided tours in Koraput, Odisha. Let's Camp, Let's Explore!" },
    ],
  }),
  component: Home,
});

const EXPERIENCES: [slug: string, label: string][] = [
  ["koraput-2-day-private", "Private tour"],
  ["three-state-adventure", "Beyond Odisha"],
  ["deomali-camping", "Camping"],
  ["talamali-valley-camping", "Camping"],
  ["rural-stay-deomali", "Rural stay"],
  ["ramachandi-camping", "Beach camping"],
];

const WHY = [
  { icon: Compass, title: "Local guided experiences", text: "Trips across Koraput planned and guided by our own team." },
  { icon: Users, title: "Packages for every group size", text: "From couples to large groups, with pricing by group size." },
  { icon: Tent, title: "Camping & rural accommodation", text: "Tents, mati cottages and village stays to choose from." },
  { icon: Map, title: "Guided sightseeing", text: "Hills, waterfalls, cave temples and dams on our itineraries." },
  { icon: Bus, title: "Transport options", text: "Sightseeing vehicles and pickup and drop on selected packages." },
  { icon: HeartHandshake, title: "Real travel experiences", text: "Bonfires, starry skies and rural life — the real Odisha." },
  { icon: UserRound, title: "Dedicated camp caretaker", text: "A caretaker on hand at our camping locations." },
  { icon: PartyPopper, title: "Custom experiences & events", text: "Birthdays, couples, college and corporate groups." },
];

const HOME_FAQ = [
  { title: "Most asked", items: FAQ_GROUPS.flatMap((g) => g.items).filter((f) =>
    ["How can I book a camping experience?", "How much advance payment is required?", "What is included in camping?", "Is food included?", "Is self-cooking allowed?", "What are the check-in and check-out timings?", "What happens in case of bad weather?"].includes(f.q),
  ) },
];

function Home() {
  const rural = findProduct("rural-stay-deomali")!;
  const three = findProduct("three-state-adventure")!;
  const mosaic = [GALLERY_VIDEOS[0]!, ...GALLERY.filter((g) => ["/images/thuria-cottage-warli-art-06.jpg", "/images/rani-duduma-tree-lights-05.jpg", IMG.deomali, "/images/camp-ground-tents-shelter-01.jpg"].includes(g.src))];

  return (
    <>
      <Hero />

      {/* Intro */}
      <section id="discover" className="scroll-mt-16 py-20 md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-sunset"><span className="h-px w-8 bg-current" />Rural Camps</p>
            <p className="mt-6 font-display text-[1.9rem] leading-[1.2] md:text-[2.75rem]">
              Real nature. Authentic stays. Memorable camping — in the hills, valleys and villages of <em className="text-forest">Koraput</em>.
            </p>
          </Reveal>
          <Reveal delay={150} className="self-end md:col-span-4 md:col-start-9">
            <p className="leading-relaxed text-muted-foreground">
              Pitch a tent under the stars, sleep in a traditional mati cottage, or join a guided journey to Deomali, Duduma and beyond. Simple, honest and close to the earth.
            </p>
            <dl className="mt-8 grid grid-cols-3 border-t border-border pt-6">
              <div><dt className="text-xs text-muted-foreground">Camping locations</dt><dd className="font-display text-4xl">3</dd></div>
              <div><dt className="text-xs text-muted-foreground">Camping / person</dt><dd className="font-display text-4xl">{inr(CAMP_PRICE)}</dd></div>
              <div><dt className="text-xs text-muted-foreground">Advance to book</dt><dd className="font-display text-4xl">50%</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Camping locations */}
      <section className="pb-20 md:pb-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="New camping locations" title="Discover our camping locations.">
              Three independent destinations — each with its own character. Camping from {inr(CAMP_PRICE)} per person, GST included.
            </SectionHead>
            <Reveal><Link to="/camping" className="link-line text-sm font-bold uppercase tracking-[0.14em]">Compare all three</Link></Reveal>
          </div>
          <div className="mt-12"><LocationCards /></div>
        </div>
      </section>

      {/* Pricing at a glance */}
      <section className="bg-beige py-16 md:py-20">
        <div className="container-x">
        <div className="grid gap-px bg-border md:grid-cols-[1fr_1fr_1.2fr]">
          <Reveal className="bg-beige p-6 md:p-8">
            <p className="eyebrow text-[0.62rem] text-sunset">Camping · all locations</p>
            <p className="mt-3 font-display text-5xl">{inr(CAMP_PRICE)}<span className="font-sans text-base text-muted-foreground"> /person</span></p>
            <p className="mt-1 text-sm text-muted-foreground">GST included · 2 persons {inr(2 * CAMP_PRICE)} · 3 persons {inr(3 * CAMP_PRICE)}</p>
          </Reveal>
          <Reveal delay={90} className="bg-beige p-6 md:p-8">
            <p className="eyebrow text-[0.62rem] text-sunset">Cottage · Thuria Camp Ground 1</p>
            <p className="mt-3 font-display text-5xl">{inr(COTTAGE_PRICE)}<span className="font-sans text-base text-muted-foreground"> /person</span></p>
            <p className="mt-1 text-sm text-muted-foreground">Minimum {COTTAGE_MIN_PERSONS} persons per room ({inr(COTTAGE_MIN_PERSONS * COTTAGE_PRICE)})</p>
          </Reveal>
          <Reveal delay={180} className="flex flex-col justify-between gap-5 bg-beige p-6 md:p-8">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Food, bonfire wood, cooking gas and utensils are charged separately. Prices may vary on special occasions.
            </p>
            <Link to="/camping" hash="pricing" className="btn btn-primary self-start">Full pricing & policies <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="py-20 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Our experiences" title="Travel your way.">
              Private journeys, camps under the stars, village stays and a three-state adventure.
            </SectionHead>
            <Reveal><Link to="/experiences" className="link-line text-sm font-bold uppercase tracking-[0.14em]">All experiences</Link></Reveal>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map(([slug, label], i) => (
              <PackageCard key={slug} product={findProduct(slug)!} label={label} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Rural stays — two separate properties */}
      <section className="bg-sand/50 py-20 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Rural stay & cottages" title="Stay close to nature. Feel close to home.">
            Two different places to stay — each with its own character.
          </SectionHead>
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
            <Reveal className="group">
              <Link to="/camping/$slug" params={{ slug: rural.slug }} className="block">
                <div className="overflow-hidden"><img src={rural.image} alt="Tiled-roof rural cottages near Deomali" loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" /></div>
                <p className="eyebrow mt-6 text-[0.62rem] text-earth">Near Deomali, Koraput</p>
                <h3 className="mt-2 text-3xl md:text-4xl">{rural.title}</h3>
                <p className="mt-3 text-muted-foreground">Simple village cottages with a room, bathroom and food available. From {formatINR(40000)} per person.</p>
              </Link>
            </Reveal>
            <Reveal delay={120} className="group md:mt-24">
              <Link to="/camping/$slug" params={{ slug: "thuria-camp-ground-1" }} className="block">
                <div className="overflow-hidden"><img src="/images/thuria-cottage-warli-art-06.jpg" alt="Mati cottage verandah with Warli art at Thuria" loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" /></div>
                <p className="eyebrow mt-6 text-[0.62rem] text-sunset">Thuria Camp Ground 1</p>
                <h3 className="mt-2 text-3xl md:text-4xl">Mati & tile cottages</h3>
                <p className="mt-3 text-muted-foreground">Personal bathroom, balcony and hot water. {inr(COTTAGE_PRICE)} per person, minimum {COTTAGE_MIN_PERSONS} persons per room.</p>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Beyond Odisha */}
      <section className="relative overflow-hidden bg-forest-deep text-forest-foreground">
        <img src={IMG.duduma} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/50 to-transparent" />
        <div className="container-x relative py-24 md:py-36">
          <Reveal as="p" className="eyebrow text-gold">Beyond Odisha · {three.duration}</Reveal>
          <Reveal as="h2" delay={80} className="mt-4 max-w-3xl text-[2.5rem] leading-[1.03] md:text-7xl">Three States. Four Days. Countless Memories.</Reveal>
          <Reveal as="p" delay={160} className="mt-6 max-w-xl text-lg text-forest-foreground/85">
            Koraput, Araku Valley &amp; Borra Caves, then Chitrakoot and Tirathgarh falls. From {formatINR(750000)}/person, based on four travellers.
          </Reveal>
          <Reveal delay={220}>
            <Link to="/private-tours/$slug" params={{ slug: three.slug }} className="btn btn-light mt-9">See the itinerary</Link>
          </Reveal>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-20 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Discover Koraput" title="Mountains, waterfalls & ancient temples." />
            <Reveal><Link to="/destinations" className="link-line text-sm font-bold uppercase tracking-[0.14em]">All destinations</Link></Reveal>
          </div>
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar md:gap-6 md:px-10 xl:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.name} delay={(i % 4) * 80} className="group w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-[26%]">
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                  <img src={d.image} alt={d.name} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
                </div>
                <figcaption className="mt-4">
                  <p className="eyebrow text-[0.6rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 font-display text-2xl">{d.name}</p>
                  <p className="text-sm text-muted-foreground">{d.note}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery mosaic */}
      <section className="bg-beige py-20 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Travel memories" title="Moments from our camps." />
            <Reveal><Link to="/gallery" className="link-line text-sm font-bold uppercase tracking-[0.14em]">View full gallery</Link></Reveal>
          </div>
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
            {mosaic.map((m, i) => (
              <Reveal
                key={m.src}
                variant="image"
                delay={i * 70}
                className={`group relative overflow-hidden ${i === 0 ? "row-span-2" : i === 1 ? "col-span-1 row-span-2 md:col-span-2 md:row-span-1" : i === 2 ? "row-span-2" : ""}`}
              >
                <Link to="/gallery" className="absolute inset-0 block" aria-label={`Open gallery: ${m.alt}`}>
                  <img src={m.poster ?? m.src} alt={m.alt} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
                  {m.type === "video" && (
                    <span className="absolute inset-0 grid place-items-center bg-forest-deep/25">
                      <span className="grid h-14 w-14 place-items-center rounded-full border border-forest-foreground/70 text-forest-foreground backdrop-blur-sm transition group-hover:scale-110"><Play className="ml-0.5" size={20} /></span>
                    </span>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Rural Camps */}
      <section className="py-20 md:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Why Rural Camps" title="Local hands. Real journeys." />
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 80} className="border-t border-border pt-6">
                <w.icon size={26} strokeWidth={1.4} className="text-sunset" />
                <h3 className="mt-5 text-xl leading-snug">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-beige"><BookingSection /></div>

      <FaqSection groups={HOME_FAQ} />
      <div className="container-x -mt-10 pb-20 md:pb-28">
        <Link to="/camping" hash="faq" className="link-line text-sm font-bold uppercase tracking-[0.14em]">See all questions</Link>
      </div>

      <EnquiryBand image="/images/thuria-cottage-valley-05.jpg" />
    </>
  );
}
