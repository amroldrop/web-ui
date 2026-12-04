import React from "react";
import { ArrowLeftRight, Laptop, QrCode, Wifi } from "lucide-react";
import type { TranslationContent } from "../i18n";

interface HowItWorksSectionProps {
  t: TranslationContent;
}

const STEP_ICONS = [Laptop, Wifi, QrCode, ArrowLeftRight];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ t }) => {
  return (
    <section id="how-it-works" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {t.howItWorks.subtitle}
            </p>

            {/* Minimal Topology Schematic */}
            <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">
                {t.howItWorks.topologyLabel}
              </p>
              <div dir="ltr" className="mt-3">
                <svg
                  viewBox="0 0 360 110"
                  className="w-full"
                  fill="none"
                  aria-hidden="true"
                >
                <rect
                  x="6"
                  y="18"
                  width="112"
                  height="74"
                  rx="10"
                  className="fill-paper stroke-line"
                  strokeWidth="1.5"
                />
                <text x="20" y="45" className="fill-ink text-[11px] font-semibold" fontFamily="monospace">
                  WINDOWS
                </text>
                <text x="20" y="63" className="fill-cobalt text-[10px]" fontFamily="monospace">
                  Axum HTTPS
                </text>
                <text x="20" y="79" className="fill-ink-subtle text-[9px]" fontFamily="monospace">
                  :52431
                </text>

                <path
                  d="M124 44H236"
                  className="stroke-cobalt"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <path d="M230 39L237 44L230 49" className="stroke-cobalt" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <path
                  d="M236 68H124"
                  className="stroke-mint"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <path d="M130 63L123 68L130 73" className="stroke-mint" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <text x="148" y="34" className="fill-ink-muted text-[9px]" fontFamily="monospace">
                  ECDSA P-256
                </text>
                <text x="152" y="86" className="fill-ink-muted text-[9px]" fontFamily="monospace">
                  WSS Events
                </text>

                <rect
                  x="242"
                  y="18"
                  width="112"
                  height="74"
                  rx="10"
                  className="fill-paper stroke-line"
                  strokeWidth="1.5"
                />
                <text x="256" y="45" className="fill-ink text-[11px] font-semibold" fontFamily="monospace">
                  ANDROID
                </text>
                <text x="256" y="63" className="fill-mint text-[10px]" fontFamily="monospace">
                  Pinned TLS
                </text>
                <text x="256" y="79" className="fill-ink-subtle text-[9px]" fontFamily="monospace">
                  Kotlin SAF
                </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Numbered Steps Rail */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-line border-y border-line">
              {t.howItWorks.steps.map((step, idx) => {
                const Icon = STEP_ICONS[idx] ?? Laptop;
                return (
                  <li
                    key={step.number}
                    className="group grid grid-cols-1 gap-4 py-7 sm:grid-cols-[76px_1fr] sm:gap-6"
                  >
                    <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                      <span className="font-mono text-2xl font-bold tracking-tight text-cobalt">
                        {step.number}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors group-hover:border-cobalt group-hover:text-cobalt">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {step.detail}
                      </p>
                      <div className="mt-3 inline-flex items-center rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        <bdi dir="ltr">{step.techNote}</bdi>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
