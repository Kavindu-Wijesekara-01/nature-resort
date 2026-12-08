import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Check, ChevronRight, Maximize, Trees, Users } from "lucide-react";
import { RoomGallery } from "@/components/gallery/room-gallery";
import { RoomBookingCard } from "@/components/forms/room-booking-card";
import { RoomCard } from "@/components/sections/room-card";
import { Section } from "@/components/ui/section";
import { rooms } from "@/data/site";
import { formatLKR } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.summary} From ${formatLKR(room.price)} per night, breakfast included.`,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: { images: [{ url: room.photos[0].src, alt: room.photos[0].alt }] },
  };
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const others = rooms.filter((r) => r.slug !== room.slug);
  const facts = [
    { icon: Maximize, label: "Size", value: room.size },
    { icon: BedDouble, label: "Beds", value: room.beds },
    { icon: Users, label: "Sleeps", value: `Up to ${room.guests}` },
    { icon: Trees, label: "View", value: room.view },
  ];

  return (
    <>
      <div className="container-page pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          <Link href="/rooms" className="transition-colors hover:text-ink">Rooms</Link>
          <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          <span aria-current="page" className="text-ink">{room.name}</span>
        </nav>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="h1">{room.name}</h1>
            <p className="lead mt-3 max-w-xl">{room.summary}</p>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl text-charcoal">{formatLKR(room.price)}</p>
            <p className="text-sm text-muted">per night. {room.rateNote}.</p>
          </div>
        </div>

        <div className="mt-8">
          <RoomGallery room={room} />
        </div>
      </div>

      <Section className="pt-12! sm:pt-14!">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <li key={label} className="card p-4">
                  <Icon size={18} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                  <p className="mt-3 text-sm text-muted">{label}</p>
                  <p className="mt-0.5 font-medium">{value}</p>
                </li>
              ))}
            </ul>

            <h2 className="h2 mt-12">The room</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
              {room.details.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h2 className="mt-12 font-display text-2xl">In the room</h2>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {room.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 border-b border-line py-3">
                  <Check size={16} strokeWidth={2} className="shrink-0 text-bronze" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl">Good to know</h2>
            <ul className="mt-5 space-y-3 text-muted">
              {[...room.goodToKnow, "Pets welcome, free of charge", "Flexible and non-refundable rates available"].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-sm bg-bronze" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <RoomBookingCard room={room} />
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="sand">
        <h2 className="h2">Other rooms</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {others.map((r) => (
            <RoomCard key={r.slug} room={r} />
          ))}
        </div>
      </Section>
    </>
  );
}
