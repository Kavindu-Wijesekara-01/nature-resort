"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/gallery";

type Props = {
  photos: Pick<Photo, "src" | "alt">[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const iconButton =
  "flex h-11 w-11 items-center justify-center rounded-sm bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20";

export function Lightbox({ photos, index, onIndexChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const count = photos.length;

  const go = useCallback((delta: number) => onIndexChange((index + delta + count) % count), [index, count, onIndexChange]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("button")?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && dialog) {
        const focusable = dialog.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [go, onClose]);

  const photo = photos[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95"
    >
      <div className="flex items-center justify-between px-4 py-3 text-ivory sm:px-6">
        <p className="text-sm tabular-nums text-ivory/70" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className={iconButton}>
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous photo"
            className={`${iconButton} absolute left-2 z-10 sm:left-5`}
          >
            <ChevronLeft size={22} strokeWidth={1.5} />
          </button>
        )}
        <div className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" priority className="object-contain" />
        </div>
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next photo"
            className={`${iconButton} absolute right-2 z-10 sm:right-5`}
          >
            <ChevronRight size={22} strokeWidth={1.5} />
          </button>
        )}
      </div>

      <p className="px-6 py-4 text-center text-sm text-ivory/75">{photo.alt}</p>
    </div>
  );
}
