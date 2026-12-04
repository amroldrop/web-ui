import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, ShieldCheck, Terminal } from "lucide-react";
import type { TranslationContent } from "../i18n";

interface SecurityDeckSectionProps {
  t: TranslationContent;
}

export const SecurityDeckSection: React.FC<SecurityDeckSectionProps> = ({ t }) => {
  const [activeTabId, setActiveTabId] = useState(t.security.tabs[0].id);
  const currentTabIndex = Math.max(
    0,
    t.security.tabs.findIndex((tab) => tab.id === activeTabId)
  );
  const currentTab = t.security.tabs[currentTabIndex] ?? t.security.tabs[0];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTabId(t.security.tabs[(idx + 1) % t.security.tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTabId(
        t.security.tabs[(idx - 1 + t.security.tabs.length) % t.security.tabs.length].id
      );
    }
  };

  return (
    <section
      id="security"
      className="border-b border-line bg-instrument text-[#F3F1EC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5E88FF]">
              {t.security.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.security.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A2AAB8]">
              {t.security.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-[#34D399]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ECDSA P-256 + SHA-256 + DPAPI / Keystore</span>
          </div>
        </div>

        {/* Interactive Protocol Deck */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-instrument-panel">
          <div
            role="tablist"
            aria-label={t.security.tabsAriaLabel}
            className="flex flex-wrap border-b border-white/10 bg-black/25"
          >
            {t.security.tabs.map((tab, idx) => {
              const selected = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  id={`sec-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`sec-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`border-b-2 px-4 py-3.5 font-mono text-xs font-semibold transition-colors focus:outline-none focus-visible:bg-white/10 sm:px-6 ${
                    selected
                      ? "border-[#4E78FF] bg-white/5 text-white"
                      : "border-transparent text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`sec-panel-${currentTab.id}`}
            role="tabpanel"
            aria-labelledby={`sec-tab-${currentTab.id}`}
            className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8"
          >
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {currentTab.headline}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {currentTab.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code / Implementation Spec Panel */}
            <div dir="ltr" className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080A0F]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#94A3B8]">
                    <Terminal className="h-3.5 w-3.5 text-[#4E78FF]" aria-hidden="true" />
                    {currentTab.codeTitle}
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#E2E8F0]">
                  <code>{currentTab.codeLines.join("\n")}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Transparency Split */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#34D399]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.security.verifiedLabel}</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E8F0]">
              {t.security.verifiedItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>{t.security.pendingLabel}</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E8F0]">
              {t.security.pendingItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
