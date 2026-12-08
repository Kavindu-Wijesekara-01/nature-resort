import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { mailtoHref, whatsappHref } from "@/lib/enquiry";

/**
 * Shown after the form validates. The site has no backend, so the guest sends the
 * prepared message from their own email app or WhatsApp.
 */
export function RequestReady({
  heading,
  lines,
  subject,
  body,
  onEdit,
}: {
  heading: string;
  lines: [string, string][];
  subject: string;
  body: string;
  onEdit: () => void;
}) {
  return (
    <div className="card p-6 sm:p-8" role="status">
      <CheckCircle2 size={28} strokeWidth={1.5} className="text-bronze" aria-hidden="true" />
      <h2 className="mt-4 font-display text-2xl">{heading}</h2>
      <p className="mt-2 max-w-lg text-muted">
        Your message is ready but has not been sent yet. Send it by email or WhatsApp to reach us.
      </p>

      <dl className="mt-6 divide-y divide-line rounded-sm border border-line text-sm">
        {lines.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:gap-6">
            <dt className="w-36 shrink-0 text-muted">{label}</dt>
            <dd className="font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href={mailtoHref(subject, body)} plain>
          Send by email
        </ButtonLink>
        <ButtonLink href={whatsappHref(`${subject}\n\n${body}`)} variant="secondary" external>
          Send on WhatsApp
        </ButtonLink>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex h-12 items-center rounded-sm px-4 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          Edit details
        </button>
      </div>
    </div>
  );
}
