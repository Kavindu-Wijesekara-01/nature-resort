"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Routes that open with a full-bleed dark image, where the header starts transparent. */
const heroRoutes = ["/", "/rooms", "/experiences", "/gallery", "/about", "/contact", "/book"];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const overHero = heroRoutes.includes(pathname) && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        overHero ? "border-ivory/15 bg-transparent" : "border-line bg-ivory/95 backdrop-blur-md",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-[76px]">
        <Link href="/" aria-label="The Nature Resort, home" onClick={() => setOpen(false)}>
          <Logo inverted={overHero} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative py-1 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100",
                isActive(item.href) && "after:scale-x-100",
                overHero ? "text-ivory/85 hover:text-ivory" : "text-charcoal/75 hover:text-charcoal",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className={cn(
              "hidden items-center gap-2 text-sm transition-colors xl:flex",
              overHero ? "text-ivory/80 hover:text-ivory" : "text-muted hover:text-charcoal",
            )}
          >
            <Phone size={14} strokeWidth={1.25} aria-hidden="true" />
            {site.phone}
          </a>
          <div className="hidden sm:block">
            <ButtonLink href="/book" size="sm" plain variant={overHero ? "outline-light" : "primary"}>
              Book now
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-sm border transition-colors lg:hidden",
              overHero ? "border-ivory/40 text-ivory hover:bg-ivory/10" : "border-line text-charcoal hover:bg-sand",
            )}
          >
            {open ? <X size={18} strokeWidth={1.25} /> : <Menu size={18} strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation: height animates via grid rows, nothing else moves. */}
      <div
        id="mobile-nav"
        inert={!open}
        className={cn(
          "grid border-line bg-ivory transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="container-page max-h-[calc(100dvh-4rem)] overflow-y-auto pb-8 pt-2">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-3xl",
                        isActive(item.href) ? "text-bronze" : "text-charcoal",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ButtonLink href="/book" onClick={() => setOpen(false)} className="w-full">
                Book now
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="secondary" plain className="w-full">
                <Phone size={14} strokeWidth={1.25} aria-hidden="true" />
                {site.phone}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
