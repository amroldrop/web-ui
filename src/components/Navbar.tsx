import React, { useState } from "react";
import { Github, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { REPOSITORIES } from "../config/repositories";
import type { Language, TranslationContent } from "../i18n";
import type { ThemeMode } from "../hooks/useTheme";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  t: TranslationContent;
  lang: Language;
  theme: ThemeMode;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  t,
  theme,
  onToggleLang,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "#capabilities", label: t.nav.capabilities },
    { href: "#security", label: t.nav.security },
    { href: "#downloads", label: t.nav.downloads },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-lg"
        >
          <BrandLogo className="h-9 w-9 shrink-0" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                AmrolDrop
              </span>
              <span className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted xl:inline-block">
                {t.nav.formerly}
              </span>
            </div>
          </div>
        </a>

        <nav aria-label={t.nav.primaryNavAriaLabel} className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-ink-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-cobalt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            title={t.nav.switchLangAriaLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-xs font-semibold text-ink transition-colors hover:border-cobalt/60 hover:text-cobalt focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <Globe className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <span>{t.nav.switchLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.nav.switchThemeLabel}
            title={t.nav.switchThemeLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:border-cobalt/60 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={REPOSITORIES.organization.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-cobalt/60 hover:text-cobalt sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.github}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.nav.toggleMenuAriaLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={t.nav.mobileNavAriaLabel}
          className="border-t border-line bg-surface px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-ink-muted hover:bg-surface-muted hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={REPOSITORIES.organization.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-2 text-xs font-semibold text-ink"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.github}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
