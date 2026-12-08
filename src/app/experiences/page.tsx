import type { Metadata } from "next";
import { Car, Shirt, Sun } from "lucide-react";
import { ExperienceCard } from "@/components/sections/experience-card";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Section, SectionHeader } from "@/components/ui/section";
import { experiences, nearby, practicalNotes } from "@/data/site";

export const metadata: Metadata = {
  title: "Experiences and nearby sights",
  description:
    "Dambulla Cave Temple, Sigiriya and Minneriya National Park, with distances and drive times from The Nature Resort in Dambulla, Sri Lanka.",
  alternates: { canonical: "/experiences" },
};

const noteIcons = [Car, Shirt, Sun];

export default function ExperiencesPage() {
  return (
    <>
      <PageBanner
        crumb="Experiences"
        title="Experiences"
        description="Cave temples, a rock fortress and an elephant gathering, all within a short drive."
        image="/images/places/pidurangala.jpg"
        alt="Sigiriya rock rising above the jungle, seen from Pidurangala"
        position="50% 45%"
        stats={[
          { value: "2.4 km", label: "Cave temple" },
          { value: "17 km", label: "Sigiriya" },
          { value: "18 km", label: "Minneriya" },
          { value: "15 km", label: "Sigiriya Airport" },
        ]}
      />

      <Section>
        <SectionHeader title="From the resort" description="Distances and drive times from the resort gate." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {experiences.map((item) => (
            <div key={item.slug}>
              <ExperienceCard item={item} />
              <p className="mt-3 px-1 text-sm text-muted">{item.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader title="Also nearby" />
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {nearby.map((group) => (
            <div key={group.group}>
              <h3 className="border-b border-ink/15 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-bronze">{group.group}</h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-3 text-sm">
                    <span>{item.name}</span>
                    <span className="shrink-0 text-muted">{item.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Practical notes" />
        <ul className="mt-8 grid gap-8 sm:grid-cols-3">
          {practicalNotes.map((note, i) => {
            const Icon = noteIcons[i];
            return (
              <li key={note.title} className="flex gap-4">
                <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <h3 className="font-medium">{note.title}</h3>
                  <p className="mt-1 text-muted">{note.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBand
        title="Stay near the sights"
        image="/images/places/sigiriya.jpg"
        alt="Sigiriya rock seen across the trees"
        position="50% 40%"
      />
    </>
  );
}
