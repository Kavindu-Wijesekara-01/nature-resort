import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "gold" | "outline-light" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "border border-charcoal bg-charcoal text-ivory hover:border-bronze hover:bg-bronze",
  secondary: "border border-charcoal/30 bg-transparent text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  gold: "border border-gold bg-gold text-obsidian hover:border-ivory hover:bg-ivory",
  "outline-light": "border border-ivory/45 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-obsidian",
  light: "border border-ivory bg-ivory text-obsidian hover:border-gold hover:bg-gold",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.7rem]",
  md: "h-11 px-6 text-xs",
  lg: "h-12 px-8 text-xs",
};

export function buttonStyles({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-sm font-semibold uppercase tracking-[0.16em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Opens in a new tab and shows the diagonal arrow. */
  external?: boolean;
  /** Hide the trailing arrow. */
  plain?: boolean;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

export function ButtonLink({ href, children, variant, size, className, external, plain, ...rest }: ButtonLinkProps) {
  const cls = buttonStyles({ variant, size, className });
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      {!plain && <Icon size={14} strokeWidth={1.5} aria-hidden="true" />}
    </>
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
