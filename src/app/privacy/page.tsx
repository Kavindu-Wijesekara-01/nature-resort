import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How The Nature Resort handles the information you share when you enquire or book.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      updated="December 2026"
      intro="What we do with the details you share with us."
      sections={[
        {
          heading: "Who we are",
          body: ["The Nature Resort, Aluthwaththa, 21100 Dambulla, Sri Lanka. Contact: stay@thenatureresort.lk or +94 66 228 4870."],
        },
        {
          heading: "What we collect",
          body: [
            "When you send an enquiry or booking request, we receive your name, email address, phone number, dates, guest numbers and any notes you choose to share, such as dietary requirements or arrival times.",
            "This website has no server-side forms. Requests are prepared on your device and sent from your own email app or WhatsApp. We do not process card payments through this website.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your details to reply to your enquiry, confirm availability and prepare your stay. We may contact you about your reservation by email, phone or WhatsApp.",
            "We do not sell your information.",
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "This site links to Booking.com, WhatsApp and Google Maps. If you follow those links, their own privacy policies apply. Embedded maps are provided by Google and may set cookies according to Google's policy.",
            "This website does not run advertising trackers or third-party analytics.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "Enquiry details are kept only as long as needed to answer your question and, where a booking follows, to meet our accounting and legal obligations in Sri Lanka.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can ask us to access, correct or delete the personal information we hold about you by writing to stay@thenatureresort.lk.",
          ],
        },
        {
          heading: "Photography",
          body: [
            "Resort photographs are the property of The Nature Resort. Destination photographs are used under the licences noted in the site footer: Sigiriya and Minneriya (CC0), and the Dambulla Cave Temple photograph by Pierre André Leclercq (CC BY 4.0, Wikimedia Commons).",
          ],
        },
      ]}
    />
  );
}
