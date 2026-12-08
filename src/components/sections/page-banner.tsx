import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { StatRow } from "@/components/ui/stat-row";

export function PageBanner({
  title,
  description,
  crumb,
  image,
  alt,
  position = "50% 50%",
  stats,
}: {
  title: ReactNode;
  description?: string;
  crumb: string;
  image: string;
  alt: string;
  position?: string;
  stats?: { value: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian text-ivory">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/50 to-obsidian/60" />

      <div className="container-page relative flex min-h-[360px] flex-col justify-end pb-12 pt-28 sm:min-h-[460px] sm:pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-ivory/70">
          <Link href="/" className="transition-colors hover:text-ivory">
            Home
          </Link>
          <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          <span aria-current="page" className="text-ivory">
            {crumb}
          </span>
        </nav>
        <h1 className="h1 max-w-3xl text-ivory">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{description}</p>}
        {stats && <StatRow items={stats} tone="dark" className="mt-8 border-t border-ivory/20 pt-6" />}
      </div>
    </section>
  );
}
