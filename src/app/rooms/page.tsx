import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BedDouble, Clock, Maximize, PawPrint, ShieldCheck, Users, WifiOff } from "lucide-react";
import { PageBanner } from "@/components/sections/page-banner";
import { CtaBand } from "@/components/sections/cta-band";
import { Reviews } from "@/components/sections/reviews";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { pic } from "@/data/gallery";
import { rooms } from "@/data/site";
import { formatLKR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Rooms and rates",
  description:
    "Deluxe double, standard double and deluxe triple rooms at The Nature Resort, Dambulla. Breakfast included, private terrace, garden view. From LKR 7,819 per night.",
  alternates: { canonical: "/rooms" },
};

const policies = [
  { icon: Clock, title: "Check-in and check-out", text: "Check-in 12:00 – 23:00. Check-out until 10:00." },
  { icon: Users, title: "Children", text: "All ages welcome. No extra beds or cribs." },
  { icon: PawPrint, title: "Pets", text: "Pets stay free of charge." },
  { icon: ShieldCheck, title: "House rules", text: "Non-smoking. No parties or events." },
  { icon: WifiOff, title: "Internet", text: "No internet access at the resort." },
];

export default function RoomsPage() {
  return (
    <>
      <PageBanner
        crumb="Rooms"
        title="Rooms and rates"
        description="Three rooms of 16 m² with a private bathroom and terrace. Breakfast and parking included."
        image={pic(97).src}
        alt={pic(97).alt}
        position="50% 60%"
        stats={[
          { value: "3", label: "Room types" },
          { value: "LKR 7,819", label: "From, per night" },
          { value: "Included", label: "Breakfast" },
        ]}
      />

      <Section>
        <div className="space-y-16 lg:space-y-24">
          {rooms.map((room, i) => (
            <article key={room.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <Link
                href={`/rooms/${room.slug}`}
                className={`group relative block aspect-[4/3] overflow-hidden rounded-sm bg-sand lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                aria-label={`View ${room.name}`}
              >
                <Image
                  src={room.photos[0].src}
                  alt={room.photos[0].alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 700px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="lg:col-span-5">
                <h2 className="h2">{room.name}</h2>
                <p className="lead mt-3">{room.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-muted">
                  <li className="flex items-center gap-2">
                    <Maximize size={16} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                    {room.size}
                  </li>
                  <li className="flex items-center gap-2">
                    <BedDouble size={16} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                    {room.beds}
                  </li>
                  <li className="flex items-center gap-2">
                    <Users size={16} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                    Up to {room.guests}
                  </li>
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {room.amenities.slice(0, 6).map((a) => (
                    <li key={a} className="rounded-sm bg-sand px-3 py-1 text-sm text-muted">
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
                  <div>
                    <p className="font-display text-2xl text-charcoal">
                      {formatLKR(room.price)} <span className="font-sans text-sm text-muted">per night</span>
                    </p>
                    <p className="text-sm text-muted">{room.rateNote}</p>
                  </div>
                  <ButtonLink href={`/rooms/${room.slug}`} variant="secondary">
                    View room
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader title="Compare rooms" description="Rates include breakfast and free private parking. Taxes and fees of 18% are added." />
        <div className="mt-8 overflow-x-auto rounded-sm border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Comparison of the three room types</caption>
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th scope="col" className="px-5 py-4 font-semibold">Room</th>
                <th scope="col" className="px-5 py-4 font-semibold">Size</th>
                <th scope="col" className="px-5 py-4 font-semibold">Beds</th>
                <th scope="col" className="px-5 py-4 font-semibold">Sleeps</th>
                <th scope="col" className="px-5 py-4 font-semibold">From</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rooms.map((room) => (
                <tr key={room.slug}>
                  <th scope="row" className="px-5 py-4 font-medium">
                    <Link href={`/rooms/${room.slug}`} className="link">{room.name}</Link>
                  </th>
                  <td className="px-5 py-4 text-muted">{room.size}</td>
                  <td className="px-5 py-4 text-muted">{room.beds}</td>
                  <td className="px-5 py-4 text-muted">{room.guests}</td>
                  <td className="px-5 py-4 font-medium">{formatLKR(room.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeader title="Good to know" />
        <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {policies.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 border-t border-line pt-6 text-muted">
          Cancellation and payment terms are confirmed with your booking.{" "}
          <Link href="/terms" className="link">Read the terms</Link>.
        </p>
      </Section>

      <Reviews />
      <CtaBand title="Check availability" image={pic(46).src} alt={pic(46).alt} />
    </>
  );
}
