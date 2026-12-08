import Image from "next/image";
import { Binoculars, Landmark, Trees, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { pic } from "@/data/gallery";

const items: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Trees,
    title: "Garden retreat",
    text: "Courtyard garden with shaded seating, and a private terrace outside every room.",
  },
  {
    icon: UtensilsCrossed,
    title: "Breakfast and local dining",
    text: "Breakfast is included and served in the pavilion. Jayabima is 850 m away and Okra 950 m.",
  },
  {
    icon: Landmark,
    title: "Cave temple excursions",
    text: "Dambulla Cave Temple is 2.4 km away, with five painted caves and 150 Buddha statues.",
  },
  {
    icon: Binoculars,
    title: "Minneriya National Park",
    text: "18 km away. Elephants gather by the reservoir between June and September.",
  },
];

/** Matted, hairline-framed photograph. */
function Framed({ src, alt, sizes, className, ratio }: { src: string; alt: string; sizes: string; className?: string; ratio: string }) {
  return (
    <figure className={`border border-gold/60 bg-surface p-2 shadow-lift sm:p-3 ${className ?? ""}`}>
      <div className={`relative overflow-hidden bg-sand ${ratio}`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </figure>
  );
}

export function Sanctuary() {
  const pavilion = pic(45);
  const breakfast = pic(39);
  const garden = pic(46);

  return (
    <Section tone="sand" className="overflow-hidden">
      <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">The Sanctuary</p>
          <h2 className="h2 mt-4">The Sanctuary and local experiences</h2>
          <p className="lead mt-5">
            Three rooms around a courtyard garden, with an open-air pavilion for breakfast. Sigiriya is 17 km away.
          </p>

          <ul className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {items.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 py-5">
                <Icon size={24} strokeWidth={1} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl leading-tight">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <ButtonLink href="/experiences" variant="secondary" className="mt-9">
            Explore experiences
          </ButtonLink>
        </div>

        {/* Overlapping framed photographs. In-flow main image keeps the layout stable at every width. */}
        <div className="relative pb-24 lg:col-span-7 lg:pb-16">
          <Framed
            src={pavilion.src}
            alt={pavilion.alt}
            sizes="(min-width: 1024px) 420px, 70vw"
            ratio="aspect-[4/5]"
            className="ml-auto w-[72%] lg:w-[62%]"
          />
          <Framed
            src="/images/places/dambulla-temple.jpg"
            alt="Golden Buddha statue above the entrance to Dambulla Cave Temple"
            sizes="(min-width: 1024px) 340px, 56vw"
            ratio="aspect-[4/3]"
            className="absolute bottom-0 left-0 w-[56%] lg:bottom-4 lg:w-[44%]"
          />
          <Framed
            src={breakfast.src}
            alt={breakfast.alt}
            sizes="200px"
            ratio="aspect-square"
            className="absolute right-0 top-[58%] hidden w-[30%] sm:block lg:right-[4%] lg:top-[62%] lg:w-[26%]"
          />
          <Framed
            src={garden.src}
            alt={garden.alt}
            sizes="160px"
            ratio="aspect-[3/4]"
            className="absolute left-[3%] top-[6%] hidden w-[24%] sm:block lg:left-[4%] lg:top-[4%] lg:w-[22%]"
          />
        </div>
      </div>
    </Section>
  );
}
