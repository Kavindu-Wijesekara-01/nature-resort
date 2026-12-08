import { MapPin } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Sanctuary } from "@/components/sections/sanctuary";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { RoomCard } from "@/components/sections/room-card";
import { ExperienceCard } from "@/components/sections/experience-card";
import { Amenities } from "@/components/sections/amenities";
import { Reviews } from "@/components/sections/reviews";
import { MapEmbed } from "@/components/sections/map-embed";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatRow } from "@/components/ui/stat-row";
import { pic } from "@/data/gallery";
import { experiences, faqs, highlights, rooms, site } from "@/data/site";

const distances = [
  { name: "Dambulla town centre", distance: "700 m" },
  { name: "Dambulla Cave Temple", distance: "2.4 km" },
  { name: "Sigiriya Airport", distance: "15 km" },
  { name: "Sigiriya Lion Rock", distance: "17 km" },
  { name: "Minneriya National Park", distance: "18 km" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-label="Highlights" className="border-y border-line bg-surface">
        <div className="container-page py-8">
          <StatRow items={highlights.map((h) => ({ value: h.value, label: `${h.label}, ${h.detail}` }))} className="sm:justify-between" />
        </div>
      </section>

      <Section>
        <SectionHeader
          eyebrow="Rooms"
          title="Three garden rooms"
          description="Private bathroom and terrace in every room. Breakfast and parking included."
          action={<ButtonLink href="/rooms" variant="secondary">All rooms</ButtonLink>}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <RoomCard key={room.slug} room={room} priority={i === 0} />
          ))}
        </div>
      </Section>

      <Sanctuary />

      <Section>
        <SectionHeader eyebrow="Facilities" title="What is on site" />
        <div className="mt-10">
          <Amenities />
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader
          eyebrow="Experiences"
          title="Close to the Cultural Triangle"
          description="Distances are from the resort. Transfers and bike or car hire can be arranged at the front desk."
          action={<ButtonLink href="/experiences" variant="secondary">All experiences</ButtonLink>}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((item) => (
            <ExperienceCard key={item.slug} item={item} href={`/experiences#${item.slug}`} />
          ))}
        </div>
      </Section>

      <Section id="gallery">
        <SectionHeader
          eyebrow="Gallery"
          title="Rooms, garden and dining"
          action={<ButtonLink href="/gallery" variant="secondary">Browse by category</ButtonLink>}
        />
        <div className="mt-10">
          <GalleryGrid />
        </div>
      </Section>

      <Reviews />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Location</p>
            <h2 className="h2 mt-3">Aluthwaththa, Dambulla</h2>
            <p className="lead mt-4">{site.address}</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {distances.map((place) => (
                <li key={place.name} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="flex items-center gap-2.5">
                    <MapPin size={16} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
                    {place.name}
                  </span>
                  <span className="text-muted">{place.distance}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed className="h-[380px] sm:h-[460px] lg:h-full lg:min-h-[480px]" />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2 mt-3">Questions</h2>
            <ButtonLink href="/contact" variant="secondary" className="mt-6">
              Contact us
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>

      <CtaBand
        title="Check availability"
        description="Choose your dates and send a booking request."
        image={pic(82).src}
        alt={pic(82).alt}
      />
    </>
  );
}
