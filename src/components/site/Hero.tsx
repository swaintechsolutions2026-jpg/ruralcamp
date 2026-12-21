import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { IMG } from "@/lib/site";

// Authentic Rural Camps photographs. Portrait crops are used on phones.
const SLIDES = [
  { src: IMG.deomali, mobile: IMG.deomali, alt: "Clouds rolling over the Deomali ridges, Koraput", caption: "Deomali Hill Top", pos: "60% center" },
  { src: "/images/thuria-cottage-valley-05.jpg", mobile: "/images/thuria-cottage-twilight-01.jpg", alt: "Thuria cottages glowing at dusk beneath the hills", caption: "Thuria Camp Ground 1", pos: "center 70%" },
  { src: "/images/rani-duduma-tents-bonfire-02.jpg", mobile: "/images/rani-duduma-tree-lights-05.jpg", alt: "Tents, string lights and a bonfire at Rani Duduma", caption: "Rani Duduma", pos: "center 60%" },
];

const HEADLINE = ["Explore", "the", "Real", "Odisha"];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-deep text-forest-foreground" aria-label="Welcome to Rural Camps">
      {SLIDES.map((s, i) => (
        <div key={s.src} className={`hero-slide absolute inset-0 ${i === active ? "is-active" : ""}`} aria-hidden={i !== active}>
          <picture>
            <source media="(max-width: 767px)" srcSet={s.mobile} />
            <img
              src={s.src}
              alt={s.alt}
              {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              className="h-full w-full object-cover"
              style={{ objectPosition: s.pos }}
            />
          </picture>
        </div>
      ))}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-forest-deep/55 via-forest-deep/10 to-transparent md:w-2/3" />

      <div className="container-x relative pb-28 pt-28 md:pb-8">
        <p className="eyebrow flex items-center gap-3 text-gold animate-rise [animation-delay:500ms]">
          <span className="h-px w-8 bg-current" aria-hidden /> Koraput • Odisha • India
        </p>
        <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,12vw,3.4rem)] leading-[0.95] sm:text-7xl md:text-[min(6rem,12vh)] lg:text-[min(8.2rem,15.5vh)]">
          {HEADLINE.map((w, i) => (
            <span key={w} className="hero-word" style={{ animationDelay: `${650 + i * 110}ms` }}>
              {w}
              {i < HEADLINE.length - 1 && "\u00a0"}
              {i === 1 && <br className="hidden sm:block" />}
            </span>
          ))}
        </h1>
        <p className="mt-5 font-display text-2xl italic text-forest-foreground/95 animate-rise [animation-delay:1150ms] md:text-[2.1rem]">
          Camp Beyond the Ordinary.
        </p>
        <p className="eyebrow mt-4 text-[0.65rem] text-gold/95 animate-rise [animation-delay:1250ms]">Let's Camp, Let's Explore!</p>

        <div className="mt-8 flex flex-col gap-3 animate-rise [animation-delay:1350ms] sm:flex-row sm:flex-wrap">
          <Link to="/camping" className="btn btn-sunset">Explore Camping Locations</Link>
          <Link to="/experiences" className="btn btn-ghost-light">Explore Our Experiences</Link>
          <Link to="/contact" hash="enquire" className="btn btn-ghost-light">Plan Your Trip</Link>
        </div>
      </div>

      {/* Slide indicator */}
      <div className="container-x relative hidden items-end justify-between pb-8 md:flex">
        <div className="flex gap-6">
          {SLIDES.map((s, i) => (
            <button
              key={s.caption}
              onClick={() => setActive(i)}
              className={`group flex min-h-11 flex-col items-start gap-2 text-left text-xs font-semibold tracking-wide transition ${i === active ? "text-forest-foreground" : "text-forest-foreground/55 hover:text-forest-foreground/85"}`}
              aria-label={`Show ${s.caption}`}
              aria-pressed={i === active}
            >
              <span className="relative block h-px w-24 overflow-hidden bg-forest-foreground/30">
                <span className={`absolute inset-0 origin-left bg-gold ${i === active ? "scale-x-100 transition-transform duration-[7000ms] ease-linear" : "scale-x-0"}`} />
              </span>
              {s.caption}
            </button>
          ))}
        </div>
        <a href="#discover" className="flex flex-col items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.25em] text-forest-foreground/70" aria-label="Scroll down">
          Scroll
          <span className="block h-12 w-px overflow-hidden bg-forest-foreground/20"><span className="scroll-cue block h-full w-px bg-gold" /></span>
        </a>
      </div>
    </section>
  );
}
