import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/booking-form";
import { PageBanner } from "@/components/sections/page-banner";
import { Faq } from "@/components/ui/faq";
import { Section } from "@/components/ui/section";
import { pic } from "@/data/gallery";
import { bookingTerms, faqs, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book your stay",
  description: "Request a room at The Nature Resort, Dambulla. Breakfast included. No payment taken online.",
  alternates: { canonical: "/book" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
const isDate = (value?: string) => (value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "");

export default async function BookPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const guests = first(sp.guests);

  return (
    <>
      <PageBanner
        crumb="Book"
        title="Book your stay"
        description="Choose a room and dates, then send the request by email or WhatsApp. No payment is taken online."
        image={pic(93).src}
        alt={pic(93).alt}
        position="50% 60%"
      />

      <Section>
        <BookingForm
          initialRoom={first(sp.room)}
          initialCheckIn={isDate(first(sp.checkin))}
          initialCheckOut={isDate(first(sp.checkout))}
          initialGuests={guests && ["1", "2", "3"].includes(guests) ? guests : "2"}
        />
      </Section>

      <Section tone="sand">
        <h2 className="h2">Booking terms</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {bookingTerms.map((t) => (
            <li key={t.title}>
              <h3 className="font-medium">{t.title}</h3>
              <p className="mt-1.5 text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 border-t border-ink/10 pt-6 text-muted">
          Also available on{" "}
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="link text-ink">Booking.com</a>.
        </p>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2 mt-3">Before you book</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>
    </>
  );
}
