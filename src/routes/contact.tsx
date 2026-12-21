import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone, Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { CONTACT, IMG, whatsappLink } from "@/lib/site";
import { PageHero, Reveal } from "@/components/site/ui";
import { CampEnquiryForm, EnquiryForm } from "@/components/site/forms";
import { WeatherNote } from "@/components/site/camp-sections";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ location: z.string().max(60).optional() }),
  head: () => ({
    meta: [
      { title: "Contact Rural Camps — Call or WhatsApp +91 6371211372" },
      { name: "description", content: "Enquire about camping at Thuria and Rani Duduma, cottages, rural stays and Koraput tours. Rural Camps, Dumuduma, Bhubaneswar, Odisha." },
      { property: "og:title", content: "Contact Rural Camps" },
      { property: "og:description", content: "Plan your trip — call, WhatsApp or send an enquiry." },
    ],
  }),
  component: Page,
});

function Page() {
  const { location } = Route.useSearch();
  return (
    <>
      <PageHero image={IMG.kolab} imageAlt="Kolab Dam reservoir in the Koraput hills" eyebrow="Contact" title="Let's plan your trip.">
        Call, WhatsApp or send an enquiry — we'll confirm availability and the details with you.
      </PageHero>

      <section className="container-x grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="space-y-10">
          <Reveal className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-1">
            <a href={CONTACT.tel} className="group flex items-start justify-between gap-4 bg-paper p-6 transition hover:bg-beige">
              <span className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-sunset" strokeWidth={1.5} />
                <span><span className="eyebrow block text-[0.62rem] text-muted-foreground">Call now</span><span className="mt-1 block font-display text-2xl md:text-3xl">{CONTACT.phone}</span></span>
              </span>
              <ArrowUpRight className="shrink-0 text-muted-foreground transition group-hover:text-sunset" />
            </a>
            <a href={whatsappLink("Hi Rural Camps, I'd like to know about camping availability.")} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 bg-paper p-6 transition hover:bg-beige">
              <span className="flex gap-4">
                <MessageCircle className="mt-1 shrink-0 text-sunset" strokeWidth={1.5} />
                <span><span className="eyebrow block text-[0.62rem] text-muted-foreground">WhatsApp enquiry</span><span className="mt-1 block font-display text-2xl md:text-3xl">Chat with us</span></span>
              </span>
              <ArrowUpRight className="shrink-0 text-muted-foreground transition group-hover:text-sunset" />
            </a>
          </Reveal>
          <Reveal className="flex items-start gap-4">
            <MapPin className="mt-1 shrink-0 text-sunset" strokeWidth={1.5} />
            <address className="not-italic leading-relaxed">
              <span className="eyebrow block text-[0.62rem] text-muted-foreground">Office</span>
              {CONTACT.address[0]}<br />{CONTACT.address[1]}
            </address>
          </Reveal>
          <Reveal className="flex flex-wrap gap-3">
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost"><Instagram size={16} /> Instagram</a>
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="btn btn-ghost"><Facebook size={16} /> Facebook</a>
          </Reveal>
          <WeatherNote />
        </div>
        <div id="enquire" className="scroll-mt-24">
          <CampEnquiryForm defaultLocation={location ?? ""} />
        </div>
      </section>

      <section className="bg-beige py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-sunset">Tours, groups & events</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Planning a tour or a custom trip?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Private tours, college and corporate groups, birthdays, couples and family trips — tell us what you have in mind.</p>
          </Reveal>
          <EnquiryForm title="Get a custom quote" />
        </div>
      </section>
    </>
  );
}
