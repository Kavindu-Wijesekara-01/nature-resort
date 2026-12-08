import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Terms and cancellation",
  description:
    "Booking terms, cancellation policy, house rules and practical details for staying at The Nature Resort, Dambulla.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and cancellation"
      updated="December 2026"
      intro="The agreement between you and The Nature Resort. If anything is unclear, ask us before you book."
      sections={[
        {
          heading: "Rates & taxes",
          body: [
            "Room rates are quoted in Sri Lankan Rupees (LKR), per room per night, and include breakfast. Rates shown on this website are indicative and are subject to confirmation at the time of booking.",
            "An 18% tax and service charge is added to the room rate. The estimated totals on this site include that charge; the final amount is confirmed in writing.",
          ],
        },
        {
          heading: "Booking & payment",
          body: [
            "A booking request submitted through this website is an enquiry, not a confirmed reservation. Your stay is confirmed once our team replies with availability and you accept the rate.",
            "On selected flexible rates, no credit card is required to reserve and payment is made at the property. Non-refundable rates are paid before arrival. Accepted payment methods are confirmed with your booking.",
          ],
        },
        {
          heading: "Check-in & check-out",
          body: [
            "Check-in is available from 12:00 to 23:00. Check-out is until 10:00. Private check-in and check-out are available. If you expect to arrive after 23:00, please contact us in advance so we can arrange a late welcome.",
          ],
        },
        {
          heading: "Cancellation",
          body: [
            "Flexible rates may be cancelled free of charge until 6:00 PM on the day of arrival, local time. Cancellations after that time, or no-shows, may be charged the first night.",
            "Non-refundable rates cannot be cancelled or refunded. The cancellation terms that apply to your stay are those confirmed with your booking.",
          ],
        },
        {
          heading: "Children & extra beds",
          body: [
            "Children of all ages are welcome. Cribs and extra beds are not available. Room capacities are shown on each room page and must not be exceeded.",
          ],
        },
        {
          heading: "Pets",
          body: [
            "Pets are allowed free of charge. Please tell us in advance so we can prepare the room and garden. Pets should not be left unattended in the room.",
          ],
        },
        {
          heading: "House rules",
          body: [
            "The property is non-smoking. Parties, events and bachelor or bachelorette gatherings are not permitted. Please keep noise considerate after 22:00.",
            "CCTV operates outside the property and 24-hour security is on site. Free private parking is available; vehicles are left at the owner's risk.",
          ],
        },
        {
          heading: "Transfers, tours & activities",
          body: [
            "Airport shuttles, car and bicycle hire, safaris and guided visits can be arranged on request. These services are provided by third parties and paid separately unless stated otherwise. We will always tell you the price before arranging anything.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "We take reasonable care of our guests and their belongings, but we are not liable for loss, damage or injury caused by circumstances beyond our control. Guests are responsible for their own travel insurance.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of Sri Lanka. Any dispute will be handled in good faith and, where necessary, by the courts of Sri Lanka.",
          ],
        },
      ]}
    />
  );
}
