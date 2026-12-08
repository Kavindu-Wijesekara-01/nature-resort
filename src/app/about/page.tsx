import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Amenities } from "@/components/sections/amenities";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Reviews } from "@/components/sections/reviews";
import { Section, SectionHeader } from "@/components/ui/section";
import { pic } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The Nature Resort is a family-run garden retreat in Aluthwaththa, Dambulla, Sri Lanka, with three rooms around a courtyard garden.",
  alternates: { canonical: "/about" },
};

const features = [
  "Courtyard garden with shaded seating",
  "Open-air dining pavilion",
  "Private terrace in every room",
  "Free private parking",
  "Pets welcome",
  "No internet access at the resort",
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        crumb="About"
        title="About the resort"
        description="A family-run garden retreat in Aluthwaththa, Dambulla."
        image={pic(100).src}
        alt={pic(100).alt}
        position="50% 60%"
        stats={[
          { value: "3", label: "Rooms" },
          { value: "700 m", label: "To town" },
          { value: `${site.rating} / 10`, label: `${site.reviewCount} reviews` },
        ]}
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h2">Three rooms around a garden</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                The Nature Resort is a family-run retreat down a quiet lane in Aluthwaththa. Three rooms open onto a
                courtyard garden with an open-air dining pavilion.
              </p>
              <p>
                Dambulla town is 700 m away, the Dambulla Cave Temple 2.4 km and Sigiriya 17 km. Breakfast is included
                with every room.
              </p>
            </div>
            <ul className="mt-8 grid gap-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check size={16} strokeWidth={2} className="shrink-0 text-bronze" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-6 gap-3 lg:col-span-7">
            {[
              { p: pic(4), span: "col-span-4 aspect-[4/3]" },
              { p: pic(46), span: "col-span-2 aspect-[2/3] sm:aspect-auto" },
              { p: pic(29), span: "col-span-2 aspect-square" },
              { p: pic(74), span: "col-span-4 aspect-[4/3] sm:aspect-auto" },
            ].map(({ p, span }) => (
              <div key={p.src} className={`relative overflow-hidden rounded-sm bg-sand ${span}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 460px, 66vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader title="Facilities" description="Arranged at the front desk or on site." />
        <div className="mt-10">
          <Amenities />
        </div>
      </Section>

      <Reviews />
      <CtaBand title="Check availability" image={pic(74).src} alt={pic(74).alt} />
    </>
  );
}
