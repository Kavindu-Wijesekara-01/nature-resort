import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-sm border border-line bg-sand", className)}>
      <iframe
        title="Map showing The Nature Resort, Aluthwaththa, Dambulla"
        src={site.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />
      <a
        href={site.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-surface px-4 py-2 text-sm font-medium text-charcoal shadow-soft transition-colors hover:bg-ivory"
      >
        Open in Google Maps
        <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </div>
  );
}
