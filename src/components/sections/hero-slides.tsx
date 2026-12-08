"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Slide = { src: string; position: string; origin: string };

const INTERVAL_MS = 6000;

/**
 * Full-bleed background slideshow: slow opacity crossfade plus a gentle Ken Burns zoom.
 * Purely decorative, so images are hidden from assistive tech. With reduced motion it stays on the first slide.
 */
export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((current) => {
        setPrevious(current);
        return (current + 1) % slides.length;
      });
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduced, slides.length]);

  const goTo = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-obsidian" aria-hidden="true">
        {slides.map((slide, i) => {
          const isActive = i === active;
          // The outgoing slide keeps its zoom while it fades, so it never snaps back.
          const animate = !reduced && (isActive || i === previous);
          return (
            <div
              key={slide.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-[2000ms] ease-in-out",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn("object-cover", animate && "animate-kenburns")}
                style={{ objectPosition: slide.position, transformOrigin: slide.origin }}
              />
            </div>
          );
        })}
      </div>

      <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-8">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show background image ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            className="group flex h-8 w-4 items-center justify-center"
          >
            <span
              className={cn(
                "w-px transition-all duration-500",
                i === active ? "h-8 bg-gold" : "h-4 bg-ivory/45 group-hover:bg-ivory",
              )}
            />
          </button>
        ))}
      </div>
    </>
  );
}
