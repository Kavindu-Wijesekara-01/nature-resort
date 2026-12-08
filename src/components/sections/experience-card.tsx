import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { Experience } from "@/data/site";

export function ExperienceCard({ item, href }: { item: Experience; href?: string }) {
  return (
    <article id={item.slug} className="group card relative scroll-mt-28 overflow-hidden transition-shadow duration-300 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: item.position }}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h3>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <MapPin size={14} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            {item.distance}
          </li>
          <li className="flex items-center gap-1.5">
            <Clock size={14} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
            {item.drive}
          </li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  );
}
