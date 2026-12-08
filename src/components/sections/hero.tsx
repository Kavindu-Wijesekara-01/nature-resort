import { AvailabilityForm } from "@/components/forms/availability-form";
import { HeroSlides } from "@/components/sections/hero-slides";
import { ButtonLink } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { pic } from "@/data/gallery";
import { site } from "@/data/site";

/** Landscape property photos for the slideshow. Each drifts from a different origin. */
const slides = [
  { photo: pic(1), position: "50% 60%", origin: "50% 70%" },
  { photo: pic(45), position: "50% 55%", origin: "30% 60%" },
  { photo: pic(97), position: "50% 60%", origin: "70% 50%" },
  { photo: pic(82), position: "50% 50%", origin: "50% 40%" },
  { photo: pic(46), position: "50% 55%", origin: "60% 60%" },
].map(({ photo, position, origin }) => ({ src: photo.src, position, origin }));

const metrics = [
  { value: String(site.rating), suffix: "/ 10", label: "Guest rating" },
  { value: String(site.reviewCount), label: "Guest reviews" },
  { value: new Intl.NumberFormat("en-US").format(site.priceFrom), prefix: "LKR", label: "Rooms from, per night" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-ivory">
      <HeroSlides slides={slides} />
      {/* Overlay keeps the title legible over every slide. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian/80 via-obsidian/50 to-obsidian/90" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian/50 via-transparent to-obsidian/50" />

      <div className="container-page relative flex flex-1 flex-col justify-center pb-10 pt-32 text-center sm:pt-36">
        <p className="eyebrow mx-auto text-gold after:h-px after:w-8 after:bg-current after:content-['']">Dambulla, Sri Lanka</p>
        <h1 className="mt-6">
          <span className="block font-script text-[clamp(3.75rem,11vw,9rem)] font-semibold leading-[0.95] text-ivory">
            The Nature Resort
          </span>
          <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.32em] text-ivory/80 sm:text-sm">
            Garden rooms near the Cultural Triangle
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          Three rooms with breakfast included, 700 m from town and 2.4 km from the Dambulla Cave Temple.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/book" variant="gold" size="lg">
            Check availability
          </ButtonLink>
          <ButtonLink href="/rooms" variant="outline-light" size="lg" plain>
            View rooms
          </ButtonLink>
        </div>
      </div>

      {/* Unified ribbon: metrics and date search share one glass bar, separated by gold hairlines. */}
      <div className="container-page relative pb-6 sm:pb-8">
        <div className="mx-auto max-w-5xl border border-ivory/25 bg-obsidian/50 backdrop-blur-md lg:max-w-6xl">
          <div className="grid lg:grid-cols-[auto_1fr]">
            <dl className="grid grid-cols-3 divide-x divide-gold/40 border-b border-gold/40 lg:border-b-0 lg:border-r">
              {metrics.map((m) => (
                <div key={m.label} className="px-3 py-4 text-center sm:px-8 sm:py-5">
                  <dd className="flex items-baseline justify-center gap-1.5 font-display text-2xl leading-none text-gold sm:text-4xl">
                    {m.prefix && <span className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] sm:text-xs">{m.prefix}</span>}
                    <CountUp text={m.value} />
                    {m.suffix && <span className="font-sans text-[0.65rem] tracking-wider text-ivory/70 sm:text-xs">{m.suffix}</span>}
                  </dd>
                  <dt className="mt-2 text-[0.6rem] uppercase tracking-[0.16em] text-ivory/65 sm:text-xs">{m.label}</dt>
                </div>
              ))}
            </dl>
            <div className="p-4 sm:p-5 lg:flex lg:items-center lg:px-6">
              <AvailabilityForm embedded className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
