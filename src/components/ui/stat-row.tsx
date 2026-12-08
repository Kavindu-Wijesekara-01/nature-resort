import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/utils";

/** Statistics row. Numeric values count up once when scrolled into view. */
export function StatRow({
  items,
  tone = "light",
  className,
}: {
  items: { value: string; label: string }[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-14", className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dd className={cn("font-display text-3xl leading-none sm:text-4xl", tone === "dark" ? "text-gold" : "text-charcoal")}>
            <CountUp text={item.value} />
          </dd>
          <dt className={cn("mt-2 text-xs uppercase tracking-[0.16em]", tone === "dark" ? "text-ivory/65" : "text-muted")}>
            {item.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
