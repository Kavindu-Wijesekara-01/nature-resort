"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/gallery/lightbox";
import type { Room } from "@/data/site";
import { cn } from "@/lib/utils";

export function RoomGallery({ room }: { room: Room }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const photo = room.photos[current];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open photo viewer"
        className="group relative block aspect-[16/9] w-full overflow-hidden rounded-sm bg-sand"
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="object-cover"
        />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-sm bg-surface/95 px-4 py-2 text-sm font-medium text-charcoal shadow-soft">
          <Expand size={15} strokeWidth={1.5} aria-hidden="true" />
          {room.photos.length} photos
        </span>
      </button>

      <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-8">
        {room.photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Show photo ${i + 1}: ${p.alt}`}
              aria-current={i === current}
              className={cn(
                "relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-sand ring-offset-2 transition-opacity",
                i === current ? "opacity-100 ring-2 ring-charcoal" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={p.src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      {open && <Lightbox photos={room.photos} index={current} onIndexChange={setCurrent} onClose={() => setOpen(false)} />}
    </div>
  );
}
