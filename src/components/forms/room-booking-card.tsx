"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Field } from "@/components/forms/field";
import { ButtonLink } from "@/components/ui/button";
import { site, type Room } from "@/data/site";
import { formatLKR, isoDate, nightsBetween, plural } from "@/lib/utils";

export function RoomBookingCard({ room }: { room: Room }) {
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(String(Math.min(2, room.guests)));
  const nights = nightsBetween(checkIn, checkOut);
  const total = Math.round(room.price * nights * (1 + site.taxRate));

  useEffect(() => setToday(isoDate(new Date())), []);

  const params = new URLSearchParams({ room: room.slug, guests });
  if (checkIn) params.set("checkin", checkIn);
  if (checkOut) params.set("checkout", checkOut);

  return (
    <div className="card p-6 shadow-soft">
      <p className="text-sm text-muted">From</p>
      <p className="mt-1 font-display text-3xl text-charcoal">
        {formatLKR(room.price)} <span className="font-sans text-sm text-muted">per night</span>
      </p>
      <p className="mt-1 text-sm text-muted">{room.rateNote}</p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <Field label="Check-in" htmlFor="room-checkin">
          <input
            id="room-checkin"
            type="date"
            min={today || undefined}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && e.target.value >= checkOut) setCheckOut("");
            }}
            className="field"
          />
        </Field>
        <Field label="Check-out" htmlFor="room-checkout">
          <input
            id="room-checkout"
            type="date"
            min={checkIn || today || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="field"
          />
        </Field>
        <Field label="Guests" htmlFor="room-guests" className="col-span-2">
          <select id="room-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className="field">
            {Array.from({ length: room.guests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {plural(n, "guest")}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4 text-sm">
        <span className="text-muted">{nights > 0 ? `${plural(nights, "night")}, incl. 18% tax` : "Select dates for an estimate"}</span>
        <span className="font-medium text-ink">{nights > 0 ? formatLKR(total) : "-"}</span>
      </div>

      <ButtonLink href={`/book?${params.toString()}`} className="mt-5 w-full">
        Request this room
      </ButtonLink>
      <Link href="/contact" className="mt-3 block text-center text-sm text-muted transition-colors hover:text-ink">
        Ask a question
      </Link>

      <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-muted">
        {["Breakfast included", "Free cancellation on flexible rates", "Pay at the property on selected rates"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <Check size={14} strokeWidth={2} className="text-bronze" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
