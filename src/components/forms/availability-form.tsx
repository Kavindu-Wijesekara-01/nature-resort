"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Field } from "@/components/forms/field";
import { cn, isoDate, nightsBetween, plural } from "@/lib/utils";

/** Compact date picker that forwards to the booking page with the dates pre-filled. */
export function AvailabilityForm({
  className,
  glass = false,
  embedded = false,
}: {
  className?: string;
  glass?: boolean;
  /** No outer box: sits inside another container (the hero ribbon). Implies glass styling. */
  embedded?: boolean;
}) {
  glass = glass || embedded;
  const router = useRouter();
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const nights = nightsBetween(checkIn, checkOut);

  // Set after mount so server and client markup match.
  useEffect(() => setToday(isoDate(new Date())), []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({ guests });
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    router.push(`/book?${params.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className={cn(
        !embedded && "rounded-sm border p-4 sm:p-5",
        !embedded && (glass ? "border-ivory/25 bg-obsidian/45 backdrop-blur-md" : "border-line bg-surface shadow-lift"),
        className,
      )}>
      <div className={cn("grid gap-3 sm:gap-4 lg:items-end", embedded ? "grid-cols-2 lg:grid-cols-[1fr_1fr_8rem_auto]" : "sm:grid-cols-2 lg:grid-cols-[1fr_1fr_9rem_auto]")}>
        <Field label="Check-in" htmlFor="av-checkin" dark={glass}>
          <input
            id="av-checkin"
            type="date"
            required
            min={today || undefined}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && e.target.value >= checkOut) setCheckOut("");
            }}
            className={glass ? "field-glass" : "field"}
          />
        </Field>
        <Field label="Check-out" htmlFor="av-checkout" dark={glass}>
          <input
            id="av-checkout"
            type="date"
            required
            min={checkIn || today || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={glass ? "field-glass" : "field"}
          />
        </Field>
        <Field label="Guests" htmlFor="av-guests" dark={glass}>
          <select id="av-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className={glass ? "field-glass" : "field"}>
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {plural(n, "guest")}
              </option>
            ))}
          </select>
        </Field>
        <button
          type="submit"
          className={cn(
            "group inline-flex h-[46px] items-center justify-center gap-2.5 rounded-sm border px-4 text-xs sm:px-6 font-semibold uppercase tracking-[0.16em] transition-colors lg:col-span-1", !embedded && "sm:col-span-2",
            glass
              ? "border-gold bg-gold text-obsidian hover:border-ivory hover:bg-ivory"
              : "border-charcoal bg-charcoal text-ivory hover:border-bronze hover:bg-bronze",
          )}
        >
          {nights > 0 ? `Check ${plural(nights, "night")}` : embedded ? "Check dates" : "Check availability"}
          <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
