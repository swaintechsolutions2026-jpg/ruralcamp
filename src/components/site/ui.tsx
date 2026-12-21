import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ChevronDown, MapPin, CalendarDays } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { formatINR, startingPrice, type ItineraryDay, type Product } from "@/lib/catalog";

/* ------------------------------------------------------------------------------------------------
 * Scroll reveal — one shared IntersectionObserver. Content is visible without JS (SSR-safe):
 * the hidden state only applies once <html> has the `js-reveal` class.
 * ---------------------------------------------------------------------------------------------- */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer!.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
  }
  return observer;
}

export function Reveal({
  as: Tag = "div",
  variant,
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  variant?: "fade" | "image";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el) return;
    if (!io) {
      el.classList.add("is-visible");
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return (
    <Tag
      ref={ref}
      data-reveal={variant ?? ""}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------------------------------------ */

export function PageHero({
  image,
  mobileImage,
  eyebrow,
  title,
  children,
  imageAlt = "",
  position = "center",
}: {
  image: string;
  mobileImage?: string | undefined;
  eyebrow: string;
  title: string;
  children?: ReactNode;
  imageAlt?: string;
  position?: string;
}) {
  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-forest-deep text-forest-foreground md:min-h-[78vh]">
      <picture>
        {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover animate-slowzoom"
          style={{ objectPosition: position }}
        />
      </picture>
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-x relative pb-14 pt-36 md:pb-20">
        <p className="eyebrow text-gold animate-rise">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[2.7rem] leading-[1.02] animate-rise [animation-delay:120ms] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {title}
        </h1>
        {children && (
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-forest-foreground/85 animate-rise [animation-delay:240ms] md:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  children,
  light,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <p className={`eyebrow flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${light ? "text-gold" : "text-sunset"}`}>
        <span className="h-px w-8 bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[2.15rem] leading-[1.06] sm:text-5xl md:text-[3.6rem]">{title}</h2>
      {children && (
        <div className={`mt-5 text-base leading-relaxed md:text-lg ${light ? "text-forest-foreground/78" : "text-muted-foreground"}`}>
          {children}
        </div>
      )}
    </Reveal>
  );
}

export function productHref(p: Product) {
  if (p.type === "stay") return { to: "/camping/$slug" as const, params: { slug: p.slug } };
  if (p.type === "group-tour") return { to: "/tours/$slug" as const, params: { slug: p.slug } };
  return { to: "/private-tours/$slug" as const, params: { slug: p.slug } };
}

const unitLabel = (p: Product) => (p.options[0]?.unit === "camp" ? "camp" : "person");

export function TourCard({ tour }: { tour: Product }) {
  const from = startingPrice(tour);
  const href = productHref(tour);
  return (
    <Reveal as="article" className="group flex flex-col bg-card">
      <Link {...href} className="relative block aspect-[4/3] overflow-hidden">
        <img src={tour.image} alt={tour.title} loading="lazy" className="img-zoom h-full w-full object-cover" />
        {tour.category && <span className="eyebrow absolute left-4 top-4 bg-paper px-3 py-1.5 text-[0.62rem] text-ink">{tour.category}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-sunset"><CalendarDays size={15} /> {tour.dateLabel}</p>
        <h3 className="mt-2 text-2xl">{tour.title}</h3>
        {tour.duration && <p className="mt-1 text-sm text-muted-foreground">{tour.duration}</p>}
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="font-display text-3xl text-forest">
            {from != null ? formatINR(from) : "On request"}
            <span className="font-sans text-sm text-muted-foreground"> /person</span>
          </p>
          <Link {...href} className="btn btn-ghost !min-h-11 !px-4">Details</Link>
        </div>
      </div>
    </Reveal>
  );
}

/** Editorial package row: image, name, price and a quiet link. */
export function PackageCard({ product, label, index }: { product: Product; label?: string; index?: number }) {
  const from = startingPrice(product);
  return (
    <Reveal as="article" delay={(index ?? 0) % 3 * 90} className="group">
      <Link {...productHref(product)} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <img src={product.image} alt={product.title} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
          {label && <span className="eyebrow absolute left-0 top-5 bg-paper px-3 py-1.5 text-[0.62rem] text-ink">{label}</span>}
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[0.62rem] text-sunset">{product.kicker}</p>
            <h3 className="mt-2 text-2xl leading-tight md:text-[1.7rem]">{product.title}</h3>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin size={14} className="shrink-0" /> {product.location}</p>
          </div>
          <ArrowUpRight className="mt-1 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sunset" />
        </div>
        <p className="mt-4 border-t border-border pt-4 text-sm">
          {from != null ? (
            <>From <span className="font-display text-2xl text-forest">{formatINR(from)}</span> <span className="text-muted-foreground">/ {unitLabel(product)}</span></>
          ) : (
            <span className="text-muted-foreground">Price on request</span>
          )}
        </p>
      </Link>
    </Reveal>
  );
}

export function ImageTile({ product, className = "" }: { product: Product; className?: string }) {
  const from = startingPrice(product);
  return (
    <Link {...productHref(product)} className={`group relative block overflow-hidden text-forest-foreground ${className}`}>
      <img src={product.image} alt={product.title} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-card-overlay" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="eyebrow text-gold">{product.kicker}</p>
        <h3 className="mt-2 text-3xl leading-tight">{product.title}</h3>
        <p className="mt-2 flex items-center gap-1 text-sm text-forest-foreground/80">
          <MapPin size={14} /> {product.location}
          {from != null && <> · from {formatINR(from)}/{product.options[0]?.unit}</>}
        </p>
      </div>
    </Link>
  );
}

export function Itinerary({ days }: { days: ItineraryDay[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {days.map((d, i) => (
        <details key={d.day} open={i < 2} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4">
            <span className="flex items-baseline gap-4">
              <span className="eyebrow w-16 shrink-0 text-sunset">{d.day}</span>
              <span className="font-display text-2xl">{d.title}</span>
            </span>
            <ChevronDown className="shrink-0 transition group-open:rotate-180" size={18} />
          </summary>
          <ul className="mt-4 grid gap-2 text-muted-foreground sm:grid-cols-2 sm:pl-20">
            {d.items.map((it) => (
              <li key={it} className="flex gap-2"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-sunset" />{it}</li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

export function CheckList({ items, muted }: { items: string[]; muted?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className={`flex gap-3 ${muted ? "text-muted-foreground" : ""}`}>
          <Check size={18} className="mt-0.5 shrink-0 text-forest" /> {i}
        </li>
      ))}
    </ul>
  );
}
