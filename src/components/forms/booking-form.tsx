"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Field } from "@/components/forms/field";
import { RequestReady } from "@/components/forms/request-ready";
import { rooms, site, type Room } from "@/data/site";
import { cn, formatLKR, isoDate, nightsBetween, plural, prettyDate } from "@/lib/utils";

const arrivalSlots = ["12:00 – 14:00", "14:00 – 17:00", "17:00 – 20:00", "20:00 – 23:00"];

type Props = {
  initialRoom?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: string;
};

export function BookingForm({ initialRoom, initialCheckIn = "", initialCheckOut = "", initialGuests = "2" }: Props) {
  const [roomSlug, setRoomSlug] = useState(rooms.some((r) => r.slug === initialRoom) ? initialRoom! : rooms[0].slug);
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(initialGuests);
  const [children, setChildren] = useState("0");
  const [arrival, setArrival] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => setToday(isoDate(new Date())), []);

  const room = useMemo(() => rooms.find((r) => r.slug === roomSlug) ?? rooms[0], [roomSlug]);
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * site.taxRate);
  const total = subtotal + taxes;
  const guestCount = Number(adults) + Number(children);
  const guestText = [plural(Number(adults), "adult"), Number(children) > 0 ? plural(Number(children), "child", "children") : ""]
    .filter(Boolean)
    .join(", ");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (nights <= 0) {
      setError("Choose a check-out date after your check-in date.");
      return;
    }
    if (guestCount > room.guests) {
      setError(`The ${room.name} sleeps up to ${room.guests} guests. Reduce the guest count or choose another room.`);
      return;
    }
    setError("");
    setReady(true);
  }

  const subject = `Booking request: ${room.name}, ${prettyDate(checkIn)} to ${prettyDate(checkOut)}`;
  const body = [
    "Booking request",
    "",
    `Room: ${room.name}`,
    `Check-in: ${prettyDate(checkIn)}`,
    `Check-out: ${prettyDate(checkOut)} (${plural(nights, "night")})`,
    `Guests: ${guestText}`,
    ...(arrival ? [`Estimated arrival: ${arrival}`] : []),
    `Estimated total incl. ${site.taxRate * 100}% tax: ${formatLKR(total)}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(requests ? ["", `Notes: ${requests}`] : []),
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        {ready ? (
          <RequestReady
            heading="Booking request ready to send"
            subject={subject}
            body={body}
            onEdit={() => setReady(false)}
            lines={[
              ["Room", room.name],
              ["Dates", `${prettyDate(checkIn)} to ${prettyDate(checkOut)}, ${plural(nights, "night")}`],
              ["Guests", guestText],
              ["Estimated total", formatLKR(total)],
              ["Name", name],
              ["Email", email],
            ]}
          />
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <fieldset className="card p-6 sm:p-8">
              <legend className="sr-only">Room</legend>
              <h2 className="font-display text-xl">1. Room</h2>
              <div className="mt-5 space-y-3">
                {rooms.map((option) => {
                  const selected = option.slug === roomSlug;
                  return (
                    <label
                      key={option.slug}
                      className={cn(
                        "flex cursor-pointer items-center gap-4 rounded-sm border p-3 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-bronze",
                        selected ? "border-charcoal bg-champagne/60" : "border-line hover:border-ink/30",
                      )}
                    >
                      <input
                        type="radio"
                        name="room"
                        value={option.slug}
                        checked={selected}
                        onChange={() => setRoomSlug(option.slug)}
                        className="sr-only"
                      />
                      <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm">
                        <Image src={option.photos[0].src} alt="" fill sizes="96px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{option.name}</span>
                        <span className="block text-sm text-muted">
                          {option.beds}, up to {option.guests} guests
                        </span>
                      </span>
                      <span className="hidden text-right sm:block">
                        <span className="block font-medium">{formatLKR(option.price)}</span>
                        <span className="text-xs text-muted">per night</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border",
                          selected ? "border-charcoal bg-charcoal text-ivory" : "border-ink/25",
                        )}
                      >
                        {selected && <Check size={12} strokeWidth={2.5} />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="card p-6 sm:p-8">
              <legend className="sr-only">Your stay</legend>
              <h2 className="font-display text-xl">2. Your stay</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Check-in" htmlFor="checkin">
                  <input
                    id="checkin"
                    type="date"
                    required
                    min={today || undefined}
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      if (checkOut && e.target.value >= checkOut) setCheckOut("");
                    }}
                    className="field"
                  />
                </Field>
                <Field label="Check-out" htmlFor="checkout">
                  <input
                    id="checkout"
                    type="date"
                    required
                    min={checkIn || today || undefined}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="field"
                  />
                </Field>
                <Field label="Adults" htmlFor="adults">
                  <select id="adults" value={adults} onChange={(e) => setAdults(e.target.value)} className="field">
                    {[1, 2, 3].map((n) => (
                      <option key={n} value={n}>
                        {plural(n, "adult")}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Children" htmlFor="children">
                  <select id="children" value={children} onChange={(e) => setChildren(e.target.value)} className="field">
                    {[0, 1, 2].map((n) => (
                      <option key={n} value={n}>
                        {n === 1 ? "1 child" : `${n} children`}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Estimated arrival (optional)" htmlFor="arrival" className="sm:col-span-2">
                  <select id="arrival" value={arrival} onChange={(e) => setArrival(e.target.value)} className="field">
                    <option value="">Select a time</option>
                    {arrivalSlots.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <p className="mt-4 text-sm text-muted">Check-in is from {site.checkIn}. Contact us in advance for later arrivals.</p>
            </fieldset>

            <fieldset className="card p-6 sm:p-8">
              <legend className="sr-only">Your details</legend>
              <h2 className="font-display text-xl">3. Your details</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" htmlFor="name">
                  <input id="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className="field" />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
                </Field>
                <Field label="Phone or WhatsApp (optional)" htmlFor="phone">
                  <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="field" />
                </Field>
                <Field label="Notes (optional)" htmlFor="requests">
                  <input id="requests" value={requests} onChange={(e) => setRequests(e.target.value)} className="field" />
                </Field>
              </div>

              {error && (
                <p role="alert" className="mt-5 rounded-sm bg-alert/10 px-4 py-3 text-sm text-alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex h-12 items-center justify-center rounded-sm bg-charcoal px-7 text-sm font-medium text-ivory transition-colors hover:bg-obsidian"
              >
                Review request
              </button>
              <p className="mt-4 text-sm text-muted">
                No payment is taken. You send the request by email or WhatsApp in the next step.
              </p>
            </fieldset>
          </form>
        )}
      </div>

      <Summary room={room} checkIn={checkIn} checkOut={checkOut} nights={nights} guestText={guestText} subtotal={subtotal} taxes={taxes} total={total} />
    </div>
  );
}

function Summary({
  room,
  checkIn,
  checkOut,
  nights,
  guestText,
  subtotal,
  taxes,
  total,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestText: string;
  subtotal: number;
  taxes: number;
  total: number;
}) {
  const rows: [string, string][] = [
    ["Check-in", prettyDate(checkIn)],
    ["Check-out", prettyDate(checkOut)],
    ["Guests", guestText],
    ["Nights", nights ? String(nights) : "-"],
  ];
  return (
    <aside className="lg:col-span-5">
      <div className="card overflow-hidden shadow-soft lg:sticky lg:top-24">
        <div className="relative aspect-[16/9]">
          <Image src={room.photos[0].src} alt={room.photos[0].alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="p-6">
          <h2 className="font-display text-xl">{room.name}</h2>
          <p className="mt-1 text-sm text-muted">{room.rateNote}</p>

          <dl className="mt-5 space-y-2.5 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            {nights > 0 ? (
              <>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">
                    {formatLKR(room.price)} x {plural(nights, "night")}
                  </dt>
                  <dd>{formatLKR(subtotal)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Taxes and fees (18%)</dt>
                  <dd>{formatLKR(taxes)}</dd>
                </div>
              </>
            ) : (
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Room rate</dt>
                <dd>{formatLKR(room.price)} per night</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
              <dt className="font-medium">Estimated total</dt>
              <dd className="font-display text-2xl text-charcoal">{nights > 0 ? formatLKR(total) : "-"}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">Estimate only. The final rate is confirmed by our team.</p>
        </div>
      </div>
    </aside>
  );
}
