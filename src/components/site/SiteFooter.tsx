import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { CONTACT, NAV } from "@/lib/site";
import { CAMP_LOCATIONS } from "@/lib/camps";
import { Wordmark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-olive pb-28 pt-16 text-forest-foreground md:pb-12 md:pt-20">
      <div className="container-x grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Wordmark />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-forest-foreground/70">
            Camping, rural stays and guided tours from Koraput, Odisha — and beyond into Andhra Pradesh and Chhattisgarh.
          </p>
          <p className="mt-6 font-display text-xl italic text-gold">Real Nature. Authentic Stays.</p>
          <div className="mt-6 flex gap-2">
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Rural Camps on Instagram" className="grid h-11 w-11 place-items-center border border-forest-foreground/20 transition hover:border-gold hover:text-gold"><Instagram size={18} /></a>
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Rural Camps on Facebook" className="grid h-11 w-11 place-items-center border border-forest-foreground/20 transition hover:border-gold hover:text-gold"><Facebook size={18} /></a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp Rural Camps" className="grid h-11 w-11 place-items-center border border-forest-foreground/20 transition hover:border-gold hover:text-gold"><MessageCircle size={18} /></a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-gold">Explore</p>
          <ul className="mt-5 space-y-1 text-sm text-forest-foreground/75">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="inline-block py-1.5 transition hover:text-gold">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Camping Locations</p>
          <ul className="mt-5 space-y-1 text-sm text-forest-foreground/75">
            {CAMP_LOCATIONS.map((l) => (
              <li key={l.slug}><Link to="/camping/$slug" params={{ slug: l.slug }} className="inline-block py-1.5 transition hover:text-gold">{l.name}</Link></li>
            ))}
            <li><Link to="/upcoming-tours" className="inline-block py-1.5 transition hover:text-gold">Group tours</Link></li>
            <li><Link to="/private-tours" className="inline-block py-1.5 transition hover:text-gold">Private tours</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Contact</p>
          <address className="mt-5 space-y-3 text-sm not-italic text-forest-foreground/75">
            <p>{CONTACT.address[0]}<br />{CONTACT.address[1]}</p>
            <a href={CONTACT.tel} className="flex items-center gap-2 py-1 transition hover:text-gold"><Phone size={14} /> {CONTACT.phone}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-1 transition hover:text-gold"><MessageCircle size={14} /> WhatsApp enquiry</a>
            <Link to="/contact" hash="enquire" className="inline-block py-1 font-semibold text-forest-foreground transition hover:text-gold">Plan your camping trip →</Link>
          </address>
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col justify-between gap-2 border-t border-forest-foreground/12 pt-6 text-xs text-forest-foreground/50 sm:flex-row">
        <p>© {new Date().getFullYear()} Rural Camps. All rights reserved.</p>
        <p>Koraput • Odisha • India</p>
      </div>
    </footer>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] text-ink backdrop-blur-md md:hidden">
      <a href={CONTACT.tel} className="flex h-14 items-center justify-center gap-2 text-sm font-semibold"><Phone size={16} /> Call</a>
      <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex h-14 items-center justify-center gap-2 border-x border-ink/10 text-sm font-semibold"><MessageCircle size={16} /> WhatsApp</a>
      <Link to="/contact" hash="enquire" className="flex h-14 items-center justify-center bg-sunset text-sm font-bold text-white">Enquire</Link>
    </div>
  );
}
