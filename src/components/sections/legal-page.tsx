import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="container-page max-w-4xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          <span aria-current="page" className="text-ink">{title}</span>
        </nav>

        <header className="mt-8 border-b border-line pb-8">
          <h1 className="h1">{title}</h1>
          <p className="lead mt-4 max-w-2xl">{intro}</p>
          <p className="mt-4 text-sm text-muted">Last updated {updated}</p>
        </header>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="grid gap-3 sm:grid-cols-12 sm:gap-8">
              <h2 className="font-display text-xl sm:col-span-4">{section.heading}</h2>
              <div className="space-y-3 leading-relaxed text-muted sm:col-span-8">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 border-t border-line pt-6 text-muted">
          Questions about this page? Write to <a href={site.emailHref} className="link text-ink">{site.email}</a>.
        </p>
      </div>
    </section>
  );
}
