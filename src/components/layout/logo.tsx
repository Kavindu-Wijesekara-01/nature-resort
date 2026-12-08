import { cn } from "@/lib/utils";

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", inverted ? "text-ivory" : "text-charcoal", className)}>
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
        <path
          d="M20 3.2C11.4 8.7 6.2 16.4 6.2 24.8v11.9h27.6V24.8C33.8 16.4 28.6 8.7 20 3.2Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M20 32.5V14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M20 23.4c-4.7 0-7.3-2.6-7.8-7.3 5-.2 7.6 2.3 7.8 7.3Z" fill="currentColor" />
        <path d="M20 27.1c0-4.2 2.3-6.7 6.8-7.1.2 4.5-2.1 6.8-6.8 7.1Z" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="whitespace-nowrap font-display text-xl leading-none tracking-tight">The Nature Resort</span>
    </span>
  );
}
