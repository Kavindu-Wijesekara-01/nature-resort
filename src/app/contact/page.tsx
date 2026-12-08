import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Plane } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { MapEmbed } from "@/components/sections/map-embed";
import { PageBanner } from "@/components/sections/page-banner";
import { Faq } from "@/components/ui/faq";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { pic } from "@/data/gallery";
import { faqs, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact and directions",
  description: "Address, phone, email, WhatsApp and map for The Nature Resort in Dambulla, Sri Lanka.",
  alternates: { canonical: "/contact" },
};

const cards = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref, note: "Front desk, 24 hours" },
  { icon: Mail, label: "Email", value: site.email, href: site.emailHref, note: "Reply within a day" },
  { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: site.whatsapp, note: "Message us directly" },
  { icon: MapPin, label: "Address", value: "Aluthwaththa, Dambulla", href: site.mapUrl, note: "21100, Sri Lanka" },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        crumb="Contact"
        title="Contact and directions"
        description="Questions about dates, rooms or transfers."
        image={pic(1).src}
        alt={pic(1).alt}
        position="50% 55%"
      />

      <Section className="pb-8! sm:pb-10! lg:pb-12!">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, label, value, href, note }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card group block h-full p-5 transition-colors hover:border-charcoal/40"
              >
                <Icon size={20} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                <p className="mt-4 text-sm text-muted">{label}</p>
                <p className="mt-0.5 font-medium">{value}</p>
                <p className="mt-1 text-sm text-muted">{note}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-8! sm:pt-10! lg:pt-12!">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="h2">Send a message</h2>
            <p className="lead mt-3">We open it in your email app or WhatsApp, ready to send.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm bg-charcoal p-7 text-ivory sm:p-8">
              <h2 className="font-display text-xl">Practical details</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ivory/60" aria-hidden="true" />
                  <div>
                    <p className="font-medium">The Nature Resort</p>
                    <p className="mt-1 text-ivory/70">
                      Aluthwaththa<br />21100 Dambulla, {site.district}<br />Sri Lanka
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ivory/60" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Check-in and check-out</p>
                    <p className="mt-1 text-ivory/70">
                      Check-in {site.checkIn}<br />Check-out {site.checkOut.toLowerCase()}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Plane size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ivory/60" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Getting here</p>
                    <p className="mt-1 text-ivory/70">
                      Sigiriya Airport, 15 km<br />Airport shuttle on request
                    </p>
                  </div>
                </li>
              </ul>
              <ButtonLink href={site.mapUrl} external variant="light" size="sm" className="mt-8">
                Directions
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">Languages spoken: English.</p>
          </div>
        </div>
      </Section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
          <MapEmbed className="h-[360px] sm:h-[460px]" />
        </div>
      </section>

      <Section tone="surface" id="faq">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2 mt-3">Common questions</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </Section>
    </>
  );
}
