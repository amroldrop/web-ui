import React, { useEffect } from "react";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { DownloadsSection } from "./components/DownloadsSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Navbar } from "./components/Navbar";
import { SecurityDeckSection } from "./components/SecurityDeckSection";
import { useLanguage } from "./hooks/useLanguage";
import { useReleases } from "./hooks/useReleases";
import { useTheme } from "./hooks/useTheme";
import { translations } from "./i18n";

export const App: React.FC = () => {
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const releases = useReleases();
  const t = translations[lang];

  useEffect(() => {
    document.title = t.meta.title;
    const setMetaContent = (selector: string, content: string) => {
      const node = document.querySelector(selector);
      if (node) {
        node.setAttribute("content", content);
      }
    };
    setMetaContent('meta[name="description"]', t.meta.description);
    setMetaContent('meta[property="og:title"]', t.meta.title);
    setMetaContent('meta[property="og:description"]', t.meta.description);
    setMetaContent('meta[property="og:locale"]', lang === "fa" ? "fa_IR" : "en_US");
    setMetaContent('meta[name="twitter:title"]', t.meta.title);
    setMetaContent('meta[name="twitter:description"]', t.meta.description);
  }, [lang, t.meta.description, t.meta.title]);

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-cobalt selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cobalt focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar
        t={t}
        lang={lang}
        theme={theme}
        onToggleLang={toggleLang}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <HeroSection t={t} lang={lang} releases={releases} />
        <HowItWorksSection t={t} />
        <CapabilitiesSection t={t} />
        <SecurityDeckSection t={t} />
        <DownloadsSection
          t={t}
          lang={lang}
          releases={releases}
          onRefresh={releases.refresh}
        />
        <FaqSection t={t} />
      </main>

      <Footer t={t} releases={releases} />
    </div>
  );
};

export default App;
