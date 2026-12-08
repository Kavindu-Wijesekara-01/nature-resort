"use client";

import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";

/** Labelled score with a thin bar. The number counts up and the bar fills once when scrolled into view. */
export function ScoreBar({ label, score, max = 10 }: { label: string; score: number; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilled(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm">
        <dt className="text-ivory/65">{label}</dt>
        <dd className="font-medium text-ivory">
          <CountUp text={score.toFixed(1)} />
        </dd>
      </div>
      <div className="mt-2 h-px bg-ivory/20" aria-hidden="true">
        <div
          className="h-px bg-gold transition-[width] duration-[1600ms] ease-out"
          style={{ width: filled ? `${(score / max) * 100}%` : "0%" }}
        />
      </div>
    </div>
  );
}
