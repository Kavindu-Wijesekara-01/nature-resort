import type { ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  children,
  className,
  dark = false,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
  /** Light label for use over photography. */
  dark?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={dark ? "field-label text-ivory/70!" : "field-label"}>
        {label}
      </label>
      {children}
    </div>
  );
}
