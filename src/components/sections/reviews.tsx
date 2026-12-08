import { Star } from "lucide-react";
import { ScoreBar } from "@/components/ui/score-bar";
import { CountUp } from "@/components/ui/count-up";
import { Section, SectionHeader } from "@/components/ui/section";
import { reviews, scoreCategories, site } from "@/data/site";

export function Reviews() {
  return (
    <Section tone="dark">
      <SectionHeader eyebrow="Guest reviews" title="Rated 9.1 out of 10" tone="dark" />
      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-5">
            <span className="font-display text-7xl leading-none text-gold">
              <CountUp text={String(site.rating)} />
            </span>
            <div>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} strokeWidth={0} className="fill-gold" />
                ))}
              </span>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ivory/65">{site.reviewCount} reviews</p>
            </div>
          </div>
          <dl className="mt-10 space-y-5">
            {scoreCategories.map((cat) => (
              <ScoreBar key={cat.label} label={cat.label} score={cat.score} />
            ))}
          </dl>
        </div>

        <ul className="grid gap-px overflow-hidden border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:col-span-8">
          {reviews.map((review) => (
            <li key={review.name} className="flex flex-col bg-obsidian p-7">
              <p className="flex-1 font-display text-xl leading-snug text-ivory/90">&ldquo;{review.quote}&rdquo;</p>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-ivory/15 pt-4 text-sm">
                <div>
                  <p className="font-medium text-ivory">{review.name}</p>
                  <p className="text-ivory/60">
                    {review.origin}, {review.date}
                  </p>
                </div>
                <p className="font-display text-2xl text-gold">{review.score}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
