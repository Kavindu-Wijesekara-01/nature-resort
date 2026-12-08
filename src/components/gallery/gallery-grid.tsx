"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Lightbox } from "@/components/gallery/lightbox";
import { curatedGallery, gallery, galleryCategories, type Photo } from "@/data/gallery";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 8;

/**
 * Tile placement for the first eight photographs. Tablet and mobile use a two-column grid;
 * from lg the tiles form two interlocking 12-column blocks (5+4+3 / 7, then 7+5 / 4+3).
 */
const tileSpans = [
  "col-span-2 row-span-2 lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-4",
  "col-span-2 lg:col-span-3",
];

const curatedSrc = new Set(curatedGallery.map((p) => p.src));
const everything: Photo[] = [...curatedGallery, ...gallery.filter((p) => !curatedSrc.has(p.src))];

export function GalleryGrid({ filters = false }: { filters?: boolean }) {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const ordered = useMemo(
    () => (filter === "All" ? everything : gallery.filter((p) => p.category === filter)),
    [filter],
  );
  const initial = ordered.slice(0, INITIAL_COUNT);
  const rest = ordered.slice(INITIAL_COUNT);
  const visible = expanded ? ordered : initial;
  const countFor = (cat: string) => (cat === "All" ? gallery.length : gallery.filter((p) => p.category === cat).length);

  function toggle() {
    if (expanded) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setExpanded((v) => !v);
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      {filters && (
        <div role="group" aria-label="Filter photos" className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => {
                setFilter(cat);
                setExpanded(false);
              }}
              className={cn(
                "rounded-sm border px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                filter === cat
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-line bg-surface text-muted hover:border-charcoal/40 hover:text-charcoal",
              )}
            >
              {cat} <span className={filter === cat ? "text-gold" : "text-muted/70"}>{countFor(cat)}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 auto-rows-[9.5rem] gap-3 sm:auto-rows-[13rem] lg:auto-rows-[14rem] lg:grid-cols-12 lg:gap-4">
        {initial.map((photo, i) => (
          <li key={photo.src} className={tileSpans[i]}>
            <Tile photo={photo} onOpen={() => setActive(i)} priority={i < 2} />
          </li>
        ))}
      </ul>

      {expanded && rest.length > 0 && (
        <ul className="mt-3 columns-1 gap-3 sm:columns-2 lg:mt-4 lg:columns-3 lg:gap-4">
          {rest.map((photo, i) => (
            <li key={photo.src} className="animate-reveal mb-3 break-inside-avoid lg:mb-4" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <button
                type="button"
                onClick={() => setActive(INITIAL_COUNT + i)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative block w-full overflow-hidden rounded-sm bg-sand"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {rest.length > 0 && (
        <div className="mt-10 flex items-center gap-6">
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            className="group inline-flex items-center gap-3 border border-charcoal/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
          >
            {expanded ? "Show less" : "View more"}
            <span className="font-normal normal-case tracking-normal text-muted transition-colors group-hover:text-ivory/70">
              {expanded ? "Back to the selection" : `${rest.length} more photographs`}
            </span>
            <ChevronDown
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className={cn("transition-transform duration-300", expanded && "rotate-180")}
            />
          </button>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </div>
      )}

      {active !== null && (
        <Lightbox photos={visible} index={active} onIndexChange={setActive} onClose={() => setActive(null)} />
      )}
    </div>
  );
}

function Tile({ photo, onOpen, priority }: { photo: Photo; onOpen: () => void; priority?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${photo.alt}`}
      className="group relative block h-full w-full overflow-hidden rounded-sm bg-sand"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="pointer-events-none absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/15" />
    </button>
  );
}
