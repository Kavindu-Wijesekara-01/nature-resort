import Image from "next/image";
import Link from "next/link";
import { BedDouble, Maximize, Users } from "lucide-react";
import type { Room } from "@/data/site";
import { formatLKR } from "@/lib/utils";

export function RoomCard({ room, priority = false }: { room: Room; priority?: boolean }) {
  return (
    <article className="group card relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={room.photos[0].src}
          alt={room.photos[0].alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl">
          <Link href={`/rooms/${room.slug}`} className="after:absolute after:inset-0">
            {room.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{room.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <Maximize size={15} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            {room.size}
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble size={15} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            {room.beds}
          </li>
          <li className="flex items-center gap-1.5">
            <Users size={15} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            Up to {room.guests}
          </li>
        </ul>
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between border-t border-line pt-4">
            <p className="text-sm text-muted">From</p>
            <p className="font-display text-xl text-charcoal">
              {formatLKR(room.price)} <span className="font-sans text-sm text-muted">per night</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
