import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT, NAV } from "@/lib/site";
import logo from "@/assets/rural-camps-logo.png";

export function Wordmark({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img src={logo} alt="" width={44} height={44} className="h-10 w-10 rounded-sm md:h-11 md:w-11" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] tracking-[0.04em] md:text-2xl">RURAL CAMPS</span>
        <span className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${tone === "light" ? "text-gold" : "text-sunset"}`}>
          Let's Camp, Let's Explore!
        </span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close the menu on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          solid ? "bg-paper/95 text-ink shadow-[0_1px_0_rgb(31_42_34/0.08)] backdrop-blur-md" : "bg-transparent text-forest-foreground"
        }`}
      >
        <div className="container-x flex h-16 max-w-[100rem] items-center justify-between gap-4 md:h-20">
          <Link to="/" aria-label="Rural Camps home" className="relative z-10 shrink-0">
            <Wordmark tone={solid ? "dark" : "light"} />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-4 xl:flex 2xl:gap-7">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="relative whitespace-nowrap py-2 text-[0.78rem] font-semibold tracking-wide opacity-85 transition hover:opacity-100 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100"
                activeProps={{ className: "!opacity-100 after:!scale-x-100" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" hash="enquire" className="btn btn-sunset hidden !min-h-11 whitespace-nowrap !px-5 sm:inline-flex">
              Book / Enquire Now
            </Link>
            <button
              className="relative z-10 grid h-12 w-12 place-items-center xl:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-forest text-forest-foreground transition-[opacity,visibility] duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pb-4 pt-[4.5rem] sm:pt-24">
          <ul>
            {NAV.map((n, i) => (
              <li
                key={n.to}
                className={`border-b border-forest-foreground/12 transition duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  tabIndex={open ? 0 : -1}
                  className="flex min-h-[3.1rem] items-center justify-between py-2 font-display text-[1.6rem] leading-none sm:min-h-14 sm:text-4xl"
                  activeProps={{ className: "text-gold" }}
                >
                  {n.label}
                  <span className="eyebrow text-[0.6rem] text-forest-foreground/40">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-x grid grid-cols-2 gap-2.5 border-t border-forest-foreground/12 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a href={CONTACT.tel} tabIndex={open ? 0 : -1} className="btn btn-ghost-light"><Phone size={16} /> Call</a>
          <a href={CONTACT.whatsapp} tabIndex={open ? 0 : -1} target="_blank" rel="noreferrer" className="btn btn-ghost-light"><MessageCircle size={16} /> WhatsApp</a>
          <Link to="/contact" hash="enquire" tabIndex={open ? 0 : -1} className="btn btn-sunset col-span-2">Book / Enquire Now</Link>
        </div>
      </div>
    </>
  );
}
