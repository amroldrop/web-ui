import React from "react";
import { Cpu, FolderLock, KeyRound, Network, RefreshCw, ShieldCheck } from "lucide-react";
import type { TranslationContent } from "../i18n";

interface CapabilitiesSectionProps {
  t: TranslationContent;
}

const ICONS = [Cpu, RefreshCw, Network, FolderLock, KeyRound, ShieldCheck];

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ t }) => {
  return (
    <section id="capabilities" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            {t.capabilities.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.capabilities.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {t.capabilities.subtitle}
          </p>
        </div>

        {/* Hairline Architectural Matrix (No generic bubble cards) */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {t.capabilities.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? Cpu;
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between bg-surface p-6 transition-colors hover:bg-paper/70 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                      {item.tag}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-paper text-ink-muted">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-line/70 pt-3">
                  <p className="font-mono text-[11px] font-medium text-ink-subtle">
                    {item.spec}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
