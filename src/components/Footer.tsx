import React from "react";
import { BookOpen, ExternalLink, Github } from "lucide-react";
import { REPOSITORIES } from "../config/repositories";
import type { TranslationContent } from "../i18n";
import type { ReleasesState } from "../types/release";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  t: TranslationContent;
  releases: ReleasesState;
}

export const Footer: React.FC<FooterProps> = ({ t, releases }) => {
  const desktopTag = releases.desktop?.tagName;
  const mobileTag = releases.mobile?.tagName;

  const versionSummary =
    desktopTag || mobileTag
      ? [
          desktopTag ? `Desktop ${desktopTag}` : null,
          mobileTag ? `Mobile ${mobileTag}` : null,
        ]
          .filter(Boolean)
          .join(" • ")
      : t.footer.versionFallback;

  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12">
          <div className="sm:col-span-2 md:col-span-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-display text-lg font-bold text-ink">
                  {t.footer.formerlyNote}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {t.footer.versionLabel}: <bdi dir="ltr">{versionSummary}</bdi>
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              {t.footer.reposHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={REPOSITORIES.desktop.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.desktopRepo}</span>
                </a>
              </li>
              <li>
                <a
                  href={REPOSITORIES.mobile.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.mobileRepo}</span>
                </a>
              </li>
              <li>
                <a
                  href={REPOSITORIES.website.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.websiteRepo}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              {t.footer.docsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={REPOSITORIES.desktop.readmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.desktopDocs}</span>
                </a>
              </li>
              <li>
                <a
                  href={REPOSITORIES.mobile.readmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.mobileDocs}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              {t.footer.releasesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={REPOSITORIES.desktop.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <span>{t.footer.desktopReleases}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={REPOSITORIES.mobile.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <span>{t.footer.mobileReleases}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={REPOSITORIES.organization.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-cobalt"
                >
                  <span>{t.footer.orgProfile}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.noTelemetry}</p>
        </div>
      </div>
    </footer>
  );
};
