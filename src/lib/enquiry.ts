import { site } from "@/data/site";

/** Build a pre-filled email link. The site has no backend, so enquiries are sent from the guest's own mail client. */
export function mailtoHref(subject: string, body: string) {
  return `${site.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Build a pre-filled WhatsApp message link. */
export function whatsappHref(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
