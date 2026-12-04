import React, { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  CheckCircle2,
  FolderCheck,
  Laptop,
  Lock,
  Pause,
  Play,
  QrCode,
  Radio,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { TranslationContent } from "../i18n";

interface BridgeSimulatorProps {
  t: TranslationContent;
}

export const BridgeSimulator: React.FC<BridgeSimulatorProps> = ({ t }) => {
  const [stageIndex, setStageIndex] = useState(2); // Start on active streaming view for visual clarity
  const [direction, setDirection] = useState<"win-to-android" | "android-to-win">(
    "win-to-android"
  );
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % t.simulator.stages.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, t.simulator.stages.length]);

  const currentStage = t.simulator.stages[stageIndex];
  const isForward = direction === "win-to-android";

  const streamPercent =
    currentStage.id === "hotspot"
      ? 0
      : currentStage.id === "qr"
        ? 8
        : currentStage.id === "stream"
          ? 68
          : 100;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_64px_-28px_rgba(18,20,23,0.18)] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.65)]">
      {/* Top Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-muted/60 px-4 py-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cobalt">
            {t.simulator.eyebrow}
          </p>
          <p className="font-display text-sm font-semibold text-ink">
            {t.simulator.title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setDirection((prev) =>
                prev === "win-to-android" ? "android-to-win" : "win-to-android"
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
            <span>
              {isForward
                ? t.simulator.directionWinToAndroid
                : t.simulator.directionAndroidToWin}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            aria-label={autoPlay ? "Pause simulation" : "Play simulation"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            {autoPlay ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Device Bridge Canvas (Always LTR internally for technical network clarity) */}
      <div dir="ltr" className="bg-drafting-grid p-4 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_148px_1fr]">
          {/* Windows Node */}
          <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt-soft text-cobalt">
                  <Laptop className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">Windows 11</p>
                  <p className="font-mono text-[10px] text-ink-muted">192.168.137.1:52431</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-mint/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-mint">
                <Radio className="h-2.5 w-2.5" aria-hidden="true" />
                {t.simulator.hotspotActive}
              </span>
            </div>

            <div className="mt-3 rounded-lg border border-line/80 bg-surface-muted/50 p-2.5">
              {currentStage.id === "qr" ? (
                <div className="relative flex items-center gap-3">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white p-1.5 text-slate-900">
                    <QrCode className="h-11 w-11" aria-hidden="true" />
                    <div className="animate-qr-scan absolute inset-x-1 top-0 h-0.5 bg-cobalt shadow-[0_0_8px_rgba(26,75,255,0.9)]" />
                  </div>
                  <div className="min-w-0 font-mono text-[10px] text-ink-muted">
                    <p className="font-semibold text-ink">QR v1 • 300s TTL</p>
                    <p className="truncate">fp: 9f3a…e81c</p>
                    <p className="text-mint">OsRng token active</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5 font-mono text-[10px]">
                  <div className="flex items-center justify-between text-ink-muted">
                    <span>{isForward ? "Outbound queue" : t.simulator.partFile}</span>
                    <span className="text-ink font-semibold">
                      {isForward ? "SEND" : currentStage.id === "verified" ? "COMMITTED" : "RECV"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-surface px-2 py-1 text-ink">
                    <span className="truncate">studio_footage.mp4</span>
                    <span className="ms-2 shrink-0 text-ink-muted">1.42 GB</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-ink-subtle">
                    <span>ECDSA P-256</span>
                    <span className="text-mint">DPAPI Ready</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Wireless Conduit */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="mb-1.5 flex items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-ink">
              <Lock className="h-3 w-3 text-mint" aria-hidden="true" />
              <span>TLS 1.3</span>
            </div>

            <div className="relative flex h-8 w-full max-w-[148px] items-center justify-center">
              <div className="h-[2px] w-full rounded-full bg-line" />
              {currentStage.id === "stream" && (
                <div className="absolute inset-0 flex items-center">
                  <span
                    className={`h-2.5 w-5 rounded-full bg-cobalt shadow-[0_0_12px_rgba(26,75,255,0.65)] ${
                      isForward ? "animate-packet-forward" : "animate-packet-reverse"
                    }`}
                  />
                </div>
              )}
              {currentStage.id === "verified" && (
                <span className="absolute inline-flex h-6 w-6 items-center justify-center rounded-full bg-mint text-white shadow-sm">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              {currentStage.id === "qr" && (
                <span className="absolute inline-flex h-6 w-6 items-center justify-center rounded-full bg-cobalt text-white shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              )}
            </div>

            <div className="mt-1.5 w-full space-y-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-line/70">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    currentStage.id === "verified" ? "bg-mint" : "bg-cobalt"
                  }`}
                  style={{ width: `${streamPercent}%` }}
                />
              </div>
              <p className="text-center font-mono text-[10px] text-ink-muted">
                {currentStage.id === "stream"
                  ? "256 KiB chunks"
                  : currentStage.id === "verified"
                    ? "SHA-256 OK"
                    : currentStage.shortLabel}
              </p>
            </div>
          </div>

          {/* Android Node */}
          <div className="rounded-xl border border-line bg-surface p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-mint/15 text-mint">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">Android</p>
                  <p className="font-mono text-[10px] text-ink-muted">TRANSPORT_WIFI</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-cobalt-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-cobalt">
                <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                {t.simulator.tlsPinned}
              </span>
            </div>

            <div className="mt-3 rounded-lg border border-line/80 bg-surface-muted/50 p-2.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <FolderCheck className="h-3 w-3 text-mint" aria-hidden="true" />
                  {t.simulator.safTarget}
                </span>
                <span className="font-semibold text-ink">
                  {currentStage.id === "verified"
                    ? "100%"
                    : currentStage.id === "stream"
                      ? "68%"
                      : "READY"}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between rounded bg-surface px-2 py-1 text-ink">
                <span className="truncate">/Download/AmrolDrop</span>
                <span className="ms-2 shrink-0 text-mint">SAF</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-ink-subtle">
                <span>Keystore Auth</span>
                <span className={currentStage.id === "verified" ? "text-mint font-semibold" : ""}>
                  {currentStage.id === "verified" ? t.simulator.shaVerified : "withTrustedRoots: false"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stage Selector Footer */}
      <div className="border-t border-line bg-surface p-4">
        <div
          role="tablist"
          aria-label="Transfer stages"
          className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        >
          {t.simulator.stages.map((stage, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setStageIndex(idx);
                  setAutoPlay(false);
                }}
                className={`rounded-lg border px-2.5 py-2 text-start font-mono text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                  active
                    ? "border-cobalt bg-cobalt-soft text-cobalt font-semibold"
                    : "border-line bg-paper/60 text-ink-muted hover:text-ink"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-line/80 bg-paper/70 px-3.5 py-2.5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-ink-muted">{currentStage.summary}</p>
          <div className="shrink-0 border-t border-line/70 pt-2 sm:border-s sm:border-t-0 sm:ps-3 sm:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              {currentStage.metricLabel}
            </p>
            <p className="font-mono text-xs font-semibold text-ink">
              {currentStage.metricValue}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
