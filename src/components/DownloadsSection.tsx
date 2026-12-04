import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Laptop,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import { REPOSITORIES } from "../config/repositories";
import type { Language, TranslationContent } from "../i18n";
import type { ReleaseArtifact, ReleasesState } from "../types/release";
import { formatBytes, formatReleaseDate, shortenDigest } from "../utils/format";

interface DownloadsSectionProps {
  t: TranslationContent;
  lang: Language;
  releases: ReleasesState;
  onRefresh: () => Promise<void>;
}

const ChecksumRow: React.FC<{
  artifact: ReleaseArtifact;
  t: TranslationContent;
}> = ({ artifact, t }) => {
  const [copied, setCopied] = useState(false);
  if (!artifact.sha256) return null;

  const handleCopy = async () => {
    const text = artifact.sha256;
    if (!text) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
        return;
      }
    } catch {
      // Fall back to execCommand copy below
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="mt-2 flex items-center justify-between gap-2 rounded-md border border-line/70 bg-paper px-2.5 py-1.5 font-mono text-[11px] text-ink-muted">
      <span className="truncate">
        {t.downloads.sha256Label}:{" "}
        <bdi dir="ltr">{shortenDigest(artifact.sha256)}</bdi>
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={t.downloads.copyLabel}
        className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold text-ink hover:bg-surface-muted"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-mint" aria-hidden="true" />
            <span className="text-mint">{t.downloads.copiedLabel}</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>{t.downloads.copyLabel}</span>
          </>
        )}
      </button>
    </div>
  );
};

export const DownloadsSection: React.FC<DownloadsSectionProps> = ({
  t,
  lang,
  releases,
  onRefresh,
}) => {
  const [showAllAbis, setShowAllAbis] = useState(false);

  const statusText =
    releases.status === "live"
      ? t.downloads.sourceLive
      : releases.status === "snapshot"
        ? t.downloads.sourceSnapshot
        : releases.status === "loading"
          ? t.downloads.sourceLoading
          : t.downloads.sourceError;

  const win = releases.desktop;
  const android = releases.mobile;
  const extraAndroidApks =
    android?.apkVariants.filter((a) => a.name !== android.recommendedApk?.name) ?? [];

  return (
    <section id="downloads" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              {t.downloads.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.downloads.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {t.downloads.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink-muted">
            <span
              className={`h-2 w-2 rounded-full ${
                releases.status === "live"
                  ? "bg-mint"
                  : releases.status === "error"
                    ? "bg-amber"
                    : "bg-cobalt"
              }`}
              aria-hidden="true"
            />
            <span>{statusText}</span>
            <button
              type="button"
              onClick={() => void onRefresh()}
              disabled={releases.status === "loading"}
              className="ms-1 inline-flex items-center gap-1 rounded-md border border-line bg-paper px-2 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3 w-3 ${releases.status === "loading" ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{t.downloads.refreshButton}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* WINDOWS RELEASE PANEL */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-soft text-cobalt">
                    <Laptop className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {t.downloads.windows.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{t.downloads.windows.subtitle}</p>
                  </div>
                </div>

                {win && (
                  <div className="font-mono sm:text-end">
                    <span className="inline-block rounded-md bg-cobalt-soft px-2.5 py-1 text-xs font-semibold text-cobalt">
                      {t.downloads.latestTag}: <bdi dir="ltr">{win.tagName}</bdi>
                    </span>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      {t.downloads.publishedOn}: {formatReleaseDate(win.publishedAt, lang)}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 font-mono text-xs text-ink-muted">
                {t.downloads.windows.compatibilityText}
              </p>

              {releases.status === "loading" && !win ? (
                <div className="mt-6 space-y-3" aria-busy="true">
                  <div className="h-14 animate-pulse rounded-xl bg-surface-muted" />
                  <div className="h-14 animate-pulse rounded-xl bg-surface-muted" />
                </div>
              ) : !win || (!win.nsisInstaller && !win.msiInstaller && !win.portableExecutable) ? (
                <div className="mt-6 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-ink">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="h-4 w-4 text-amber" aria-hidden="true" />
                    <span>{t.downloads.unavailableTitle}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    {releases.desktopError || t.downloads.unavailableDescription}
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {/* NSIS Installer (.exe) */}
                  {win.nsisInstaller ? (
                    <div className="rounded-xl border border-cobalt/35 bg-cobalt-soft/35 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-ink">
                              {t.downloads.windows.nsisLabel}
                            </span>
                            <span className="rounded bg-cobalt px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                              {t.downloads.windows.nsisBadge}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-xs text-ink-muted">
                            <bdi dir="ltr">{win.nsisInstaller.name}</bdi> •{" "}
                            <bdi dir="ltr">{formatBytes(win.nsisInstaller.size, lang)}</bdi>
                          </p>
                        </div>
                        <a
                          href={win.nsisInstaller.downloadUrl}
                          className="inline-flex items-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>NSIS (.exe)</span>
                        </a>
                      </div>
                      <ChecksumRow artifact={win.nsisInstaller} t={t} />
                    </div>
                  ) : (
                    <p className="rounded-lg border border-line px-3 py-2 text-xs text-ink-muted">
                      {t.downloads.windows.assetMissing} (NSIS .exe)
                    </p>
                  )}

                  {/* MSI Installer (.msi) */}
                  {win.msiInstaller ? (
                    <div className="rounded-xl border border-line bg-paper/60 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-ink">
                            {t.downloads.windows.msiLabel}
                          </p>
                          <p className="mt-1 font-mono text-xs text-ink-muted">
                            <bdi dir="ltr">{win.msiInstaller.name}</bdi> •{" "}
                            <bdi dir="ltr">{formatBytes(win.msiInstaller.size, lang)}</bdi>
                          </p>
                        </div>
                        <a
                          href={win.msiInstaller.downloadUrl}
                          className="inline-flex items-center gap-2 rounded-lg border border-ink bg-surface px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>MSI (.msi)</span>
                        </a>
                      </div>
                      <ChecksumRow artifact={win.msiInstaller} t={t} />
                    </div>
                  ) : (
                    <p className="rounded-lg border border-line px-3 py-2 text-xs text-ink-muted">
                      {t.downloads.windows.assetMissing} (MSI)
                    </p>
                  )}

                  {/* Standalone Portable Executable (if published) */}
                  {win.portableExecutable && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/80 px-4 py-3 text-xs">
                      <div>
                        <span className="font-semibold text-ink">
                          {t.downloads.windows.portableLabel}
                        </span>
                        <span className="ms-2 font-mono text-ink-muted">
                          <bdi dir="ltr">
                            {win.portableExecutable.name} ({formatBytes(win.portableExecutable.size, lang)})
                          </bdi>
                        </span>
                      </div>
                      <a
                        href={win.portableExecutable.downloadUrl}
                        className="font-mono font-semibold text-cobalt hover:underline"
                      >
                        {t.downloads.windows.portableAction}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
              {win?.checksumsFile ? (
                <a
                  href={win.checksumsFile.downloadUrl}
                  className="inline-flex items-center gap-1.5 font-mono font-medium text-ink-muted hover:text-ink"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
                  <span>{t.downloads.checksumsLink}</span>
                </a>
              ) : (
                <span />
              )}

              <a
                href={REPOSITORIES.desktop.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-cobalt hover:underline"
              >
                <span>{t.downloads.allReleases}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ANDROID RELEASE PANEL */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mint/15 text-mint">
                    <Smartphone className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {t.downloads.android.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{t.downloads.android.subtitle}</p>
                  </div>
                </div>

                {android && (
                  <div className="font-mono sm:text-end">
                    <span className="inline-block rounded-md bg-mint/15 px-2.5 py-1 text-xs font-semibold text-mint">
                      {t.downloads.latestTag}: <bdi dir="ltr">{android.tagName}</bdi>
                    </span>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      {t.downloads.publishedOn}: {formatReleaseDate(android.publishedAt, lang)}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 font-mono text-xs text-ink-muted">
                {t.downloads.android.compatibilityText}
              </p>

              {releases.status === "loading" && !android ? (
                <div className="mt-6 space-y-3" aria-busy="true">
                  <div className="h-16 animate-pulse rounded-xl bg-surface-muted" />
                  <div className="h-12 animate-pulse rounded-xl bg-surface-muted" />
                </div>
              ) : !android || !android.recommendedApk ? (
                <div className="mt-6 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-ink">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="h-4 w-4 text-amber" aria-hidden="true" />
                    <span>{t.downloads.unavailableTitle}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    {releases.mobileError || t.downloads.unavailableDescription}
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {/* Primary Recommended APK */}
                  <div className="rounded-xl border border-mint/40 bg-mint/10 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-ink">
                            {t.downloads.android.downloadPrimary}
                          </span>
                          <span className="rounded bg-mint px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                            {t.downloads.android.recommendedBadge}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-ink-muted">
                          <bdi dir="ltr">{android.recommendedApk.name}</bdi> •{" "}
                          <bdi dir="ltr">{android.recommendedApk.architecture}</bdi> •{" "}
                          <bdi dir="ltr">{formatBytes(android.recommendedApk.size, lang)}</bdi>
                        </p>
                      </div>

                      <a
                        href={android.recommendedApk.downloadUrl}
                        className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-paper transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>APK ({android.recommendedApk.kind})</span>
                      </a>
                    </div>
                    <ChecksumRow artifact={android.recommendedApk} t={t} />
                  </div>

                  {/* Other Android ABI Builds */}
                  {extraAndroidApks.length > 0 && (
                    <div className="rounded-xl border border-line bg-paper/50">
                      <button
                        type="button"
                        aria-expanded={showAllAbis}
                        onClick={() => setShowAllAbis((prev) => !prev)}
                        className="flex w-full items-center justify-between px-4 py-3 text-xs font-semibold text-ink hover:bg-surface-muted/60"
                      >
                        <span>
                          {t.downloads.android.otherAbis} ({extraAndroidApks.length})
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-ink-muted transition-transform ${
                            showAllAbis ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {showAllAbis && (
                        <div className="divide-y divide-line border-t border-line">
                          {extraAndroidApks.map((apk) => (
                            <div key={apk.name} className="px-4 py-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <p className="font-mono text-xs font-semibold text-ink">
                                    <bdi dir="ltr">{apk.name}</bdi>
                                  </p>
                                  <p className="font-mono text-[11px] text-ink-muted">
                                    <bdi dir="ltr">{apk.architecture}</bdi> •{" "}
                                    <bdi dir="ltr">{formatBytes(apk.size, lang)}</bdi>
                                  </p>
                                </div>
                                <a
                                  href={apk.downloadUrl}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-ink hover:border-cobalt hover:text-cobalt"
                                >
                                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>APK</span>
                                </a>
                              </div>
                              <ChecksumRow artifact={apk} t={t} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <p className="rounded-lg border border-line/80 bg-paper px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
                    {t.downloads.android.sideloadNote}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
              {android?.checksumsFile ? (
                <a
                  href={android.checksumsFile.downloadUrl}
                  className="inline-flex items-center gap-1.5 font-mono font-medium text-ink-muted hover:text-ink"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
                  <span>{t.downloads.checksumsLink}</span>
                </a>
              ) : (
                <span />
              )}

              <a
                href={REPOSITORIES.mobile.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-cobalt hover:underline"
              >
                <span>{t.downloads.allReleases}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
