import { Plus } from "lucide-react";

/** Native disclosure elements: keyboard accessible, no JavaScript, no motion. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-base font-medium text-ink">{item.q}</span>
            <Plus
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-bronze transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-2xl pb-6 pr-10 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
