"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Parsed = { prefix: string; value: number; decimals: number; grouped: boolean; suffix: string };

/** Split a display string such as "LKR 7,819", "2.4 km" or "9.1 / 10" into its animatable number and surrounding text. */
function parse(text: string): Parsed | null {
  const match = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, num, suffix] = match;
  return {
    prefix,
    value: parseFloat(num.replace(/,/g, "")),
    decimals: num.includes(".") ? num.split(".")[1].length : 0,
    grouped: num.includes(","),
    suffix,
  };
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts up from 0 to the number inside `text` the first time it scrolls into view.
 * Server markup contains the final value, so it reads correctly without JavaScript.
 * Strings with no number render unchanged. Respects reduced motion.
 */
export function CountUp({ text, duration = 1600, className }: { text: string; duration?: number; className?: string }) {
  const parsed = parse(text);
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(parsed ? parsed.value : 0);

  // Reset to 0 before first paint so the final value never flashes.
  useLayoutEffect(() => {
    if (!parsed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCurrent(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!parsed || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        setCurrent(parsed.value * easeOutCubic(t));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, duration]);

  if (!parsed) return <span className={className}>{text}</span>;

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
    useGrouping: parsed.grouped,
  }).format(current);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "lining-nums tabular-nums" }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {formatted}
        {parsed.suffix}
      </span>
    </span>
  );
}
