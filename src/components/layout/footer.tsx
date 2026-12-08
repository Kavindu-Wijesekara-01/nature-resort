import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { nav, site } from "@/data/site";

const contact = [
  { icon: MapPin, label: site.address, href: site.mapUrl, external: true },
  { icon: Phone, label: site.phone, href: site.phoneHref },
  { icon: Mail, label: site.email, href: site.emailHref },
  { icon: MessageCircle, label: "WhatsApp", href: site.whatsapp, external: true },
];

export function Footer() {
  return (
    <footer className="bg-obsidian text-ivory">
      <div className="container-page">
        <div className="grid gap-12 py-14 md:grid-cols-12 lg:py-16">
          <div className="md:col-span-5">
            <Link href="/" aria-label="The Nature Resort, home">
              <Logo inverted />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">{site.description}</p>
            <p className="mt-5 text-sm text-ivory/65">
              <span className="font-display text-xl text-ivory">{site.rating}</span> / 10 from {site.reviewCount} reviews
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/45">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[...nav, { href: "/book", label: "Book" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/75 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/45">Contact</h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {contact.map(({ icon: Icon, label, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-start gap-3 text-ivory/75 transition-colors hover:text-ivory"
                  >
                    <Icon size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ivory/45" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ivory/55">
              Check-in {site.checkIn}. Check-out {site.checkOut.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/10 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} The Nature Resort, Dambulla.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-ivory">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-ivory">
                Terms and cancellation
              </Link>
            </li>
            <li>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ivory"
              >
                Booking.com
              </a>
            </li>
          </ul>
        </div>
        <p className="pb-8 text-xs leading-relaxed text-ivory/35">
          Destination photographs from Wikimedia Commons: Sigiriya and Minneriya (CC0); Dambulla Cave Temple by
          Pierre Andr&eacute; Leclercq (CC BY 4.0). Resort photographs &copy; The Nature Resort.
        </p>
      </div>
    </footer>
  );
}
