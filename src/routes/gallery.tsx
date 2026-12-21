import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/lib/gallery-data";
import { PageHero, Reveal } from "@/components/site/ui";
import { EnquiryBand } from "@/components/site/camp-sections";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Camping, Cottages & Koraput Photos | Rural Camps" },
      { name: "description", content: "Photos and videos from Thuria, Rani Duduma, our cottages, bonfire nights and Koraput's landscapes." },
      { property: "og:title", content: "Gallery — Rural Camps" },
      { property: "og:description", content: "Camping experiences, cottage stays, bonfire nights and real places from Odisha." },
    ],
  }),
  component: Page,
});

type Tab = "all" | GalleryCategory;

function Page() {
  const [tab, setTab] = useState<Tab>("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const items = tab === "all" ? GALLERY : GALLERY.filter((g) => g.category === tab);
  const open = openIdx != null ? items[openIdx] : null;

  useEffect(() => {
    if (openIdx == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i == null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i == null ? i : (i - 1 + items.length) % items.length));
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIdx, items.length]);

  return (
    <>
      <PageHero image="/images/thuria-cottage-night-03.jpg" mobileImage="/images/thuria-cottage-night-03.jpg" imageAlt="Night sky over the Thuria valley" eyebrow="Travel memories" title="Gallery" position="center 65%">
        Real moments from our camps, cottages and journeys across Koraput.
      </PageHero>

      <div className="sticky top-16 z-20 border-b border-border bg-paper/95 backdrop-blur-md md:top-20">
        <div className="container-x flex gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Gallery categories">
          {[{ id: "all" as const, label: "All" }, ...GALLERY_CATEGORIES].map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`eyebrow relative min-h-12 whitespace-nowrap px-3 text-[0.62rem] transition after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-sunset after:transition-transform ${
                tab === t.id ? "text-ink after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <section className="container-x py-12 md:py-16">
        <div key={tab} className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-3 md:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.src} variant="image" delay={(i % 4) * 50} className={`${p.tall ? "row-span-2" : ""} ${!p.tall && i % 7 === 0 ? "col-span-2" : ""}`}>
              <button onClick={() => setOpenIdx(i)} className="group relative block h-full w-full overflow-hidden bg-beige text-left" aria-label={`Open: ${p.alt}`}>
                <img src={p.poster ?? p.src} alt={p.alt} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-forest-deep/80 to-transparent p-3 pt-10 text-xs font-medium text-forest-foreground opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{p.alt}</span>
                {p.type === "video" && (
                  <span className="absolute inset-0 grid place-items-center bg-forest-deep/25">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-forest-foreground/70 text-forest-foreground backdrop-blur-sm transition group-hover:scale-110"><Play className="ml-0.5" size={20} /></span>
                  </span>
                )}
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">All photographs are from Rural Camps locations and trips.</p>
      </section>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.alt} className="fixed inset-0 z-[60] flex flex-col bg-forest-deep/97 text-forest-foreground" onClick={() => setOpenIdx(null)}>
          <div className="flex items-center justify-between p-3 md:p-5">
            <p className="px-2 text-sm text-forest-foreground/75">{(openIdx ?? 0) + 1} / {items.length}</p>
            <button aria-label="Close" className="grid h-12 w-12 place-items-center" onClick={() => setOpenIdx(null)}><X /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 md:px-20" onClick={(e) => e.stopPropagation()}>
            {open.type === "video" ? (
              <video key={open.src} src={open.src} poster={open.poster} controls autoPlay playsInline className="max-h-full max-w-full" />
            ) : (
              <img key={open.src} src={open.src} alt={open.alt} className="max-h-full max-w-full object-contain" />
            )}
            <button aria-label="Previous" onClick={() => setOpenIdx((i) => ((i ?? 0) - 1 + items.length) % items.length)} className="absolute left-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center md:left-5"><ChevronLeft size={30} /></button>
            <button aria-label="Next" onClick={() => setOpenIdx((i) => ((i ?? 0) + 1) % items.length)} className="absolute right-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center md:right-5"><ChevronRight size={30} /></button>
          </div>
          <p className="px-5 pb-6 text-center text-sm text-forest-foreground/75" onClick={(e) => e.stopPropagation()}>{open.alt}</p>
        </div>
      )}

      <EnquiryBand image="/images/rani-duduma-tents-bonfire-03.jpg" title="Make your own memories." />
    </>
  );
}
