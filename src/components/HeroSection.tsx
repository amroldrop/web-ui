import React from "react";
import { ArrowDownToLine, ExternalLink, Info, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import { REPOSITORIES } from "../config/repositories";
import type { Language, TranslationContent } from "../i18n";
import type { ReleasesState } from "../types/release";
import { formatBytes } from "../utils/format";
import { BridgeSimulator } from "./BridgeSimulator";

interface HeroSectionProps {
  t: TranslationContent;
  lang: Language;
  releases: ReleasesState;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t, lang, releases }) => {
  const winInstaller =
    releases.desktop?.nsisInstaller ??
    releases.desktop?.msiInstaller ??
    releases.desktop?.portableExecutable ??
    null;
  const androidApk = releases.mobile?.recommendedApk ?? null;

  const versionTag = releases.desktop?.tagName || releases.mobile?.tagName || null;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-muted shadow-sm">
              <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
              {releases.status === "loading" && !versionTag ? (
                <span>{t.hero.loadingVersion}</span>
              ) : versionTag ? (
                <span className="font-mono font-semibold text-ink">
                  {t.hero.badgePrefix}: {versionTag}
                </span>
              ) : (
                <span>{t.hero.badgeUnavailable}</span>
              )}
              <span className="text-line">|</span>
              <span>{t.hero.platformsLabel}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="mt-1 block text-cobalt">{t.hero.headlineLine2}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Primary Download Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
              {winInstaller ? (
                <a
                  href={winInstaller.downloadUrl}
                  className="inline-flex items-center justify-between gap-3 rounded-xl bg-cobalt px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-cobalt/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ArrowDownToLine className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.hero.downloadWindows}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded bg-white/20 px-2 py-0.5 font-mono text-[11px]">
                    <bdi dir="ltr">{releases.desktop?.tagName} • {formatBytes(winInstaller.size, lang)}</bdi>
                  </span>
                </a>
              ) : (
                <a
                  href="#downloads"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {releases.status === "loading"
                      ? t.hero.downloadWindows
                      : t.hero.unavailableWindows}
                  </span>
                </a>
              )}

              {androidApk ? (
                <a
                  href={androidApk.downloadUrl}
                  className="inline-flex items-center justify-between gap-3 rounded-xl border border-ink bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Smartphone className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                    <span>{t.hero.downloadAndroid}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                    <bdi dir="ltr">{releases.mobile?.tagName} • {formatBytes(androidApk.size, lang)}</bdi>
                  </span>
                </a>
              ) : (
                <a
                  href="#downloads"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <Smartphone className="h-4 w-4 text-mint" aria-hidden="true" />
                  <span>
                    {releases.status === "loading"
                      ? t.hero.downloadAndroid
                      : t.hero.unavailableAndroid}
                  </span>
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
              <a
                href="#downloads"
                className="font-semibold text-cobalt underline-offset-4 hover:underline"
              >
                {t.hero.otherInstallersLink}
              </a>
              <span aria-hidden="true">•</span>
              <a
                href={REPOSITORIES.desktop.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink"
              >
                <span>{t.hero.viewReleases}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {/* Technical Telemetry Hairline Strip */}
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              <div className="flex items-center gap-2.5 bg-surface px-3.5 py-2.5">
                <Wifi className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                <dd className="font-mono text-[11px] font-medium text-ink">
                  {t.hero.telemetryStrip.transport}
                </dd>
              </div>
              <div className="flex items-center gap-2.5 bg-surface px-3.5 py-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                <dd className="font-mono text-[11px] font-medium text-ink">
                  {t.hero.telemetryStrip.pinning}
                </dd>
              </div>
              <div className="flex items-center gap-2.5 bg-surface px-3.5 py-2.5">
                <ArrowDownToLine className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                <dd className="font-mono text-[11px] font-medium text-ink">
                  {t.hero.telemetryStrip.chunk}
                </dd>
              </div>
              <div className="flex items-center gap-2.5 bg-surface px-3.5 py-2.5">
                <Info className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <dd className="font-mono text-[11px] font-medium text-ink">
                  {t.hero.telemetryStrip.cloud}
                </dd>
              </div>
            </dl>

            {/* Transparent Verification Note */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber/30 bg-amber/10 px-3.5 py-2.5 text-xs leading-relaxed text-ink">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
              <p>{t.hero.honestyBanner}</p>
            </div>
          </div>

          {/* Interactive Device Bridge Column */}
          <div className="min-w-0 lg:col-span-7">
            <BridgeSimulator t={t} />
          </div>
        </div>
      </div>
    </section>
  );
};
