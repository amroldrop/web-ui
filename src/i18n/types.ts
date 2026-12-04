export type Language = "en" | "fa";

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    primaryNavAriaLabel: string;
    mobileNavAriaLabel: string;
    toggleMenuAriaLabel: string;
    howItWorks: string;
    capabilities: string;
    security: string;
    downloads: string;
    faq: string;
    github: string;
    switchLangLabel: string;
    switchLangAriaLabel: string;
    switchThemeLabel: string;
    formerly: string;
  };
  hero: {
    badgePrefix: string;
    badgeUnavailable: string;
    platformsLabel: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    downloadWindows: string;
    downloadAndroid: string;
    unavailableWindows: string;
    unavailableAndroid: string;
    otherInstallersLink: string;
    viewReleases: string;
    loadingVersion: string;
    unavailableAsset: string;
    honestyBanner: string;
    telemetryStrip: {
      transport: string;
      chunk: string;
      pinning: string;
      cloud: string;
    };
  };
  simulator: {
    eyebrow: string;
    title: string;
    directionWinToAndroid: string;
    directionAndroidToWin: string;
    pauseLabel: string;
    playLabel: string;
    stagesAriaLabel: string;
    chunksBadge: string;
    shaOkBadge: string;
    outboundQueue: string;
    safUploadSource: string;
    readyBadge: string;
    sendBadge: string;
    recvBadge: string;
    committedBadge: string;
    stages: {
      id: "hotspot" | "qr" | "stream" | "verified";
      label: string;
      shortLabel: string;
      summary: string;
      metricLabel: string;
      metricValue: string;
    }[];
    windowsLabel: string;
    androidLabel: string;
    hotspotActive: string;
    tlsPinned: string;
    safTarget: string;
    partFile: string;
    shaVerified: string;
    dpapiReady: string;
    keystoreAuth: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    topologyLabel: string;
    steps: {
      number: string;
      title: string;
      detail: string;
      techNote: string;
    }[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      tag: string;
      title: string;
      description: string;
      spec: string;
    }[];
  };
  security: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabsAriaLabel: string;
    tabs: {
      id: "tls" | "pairing" | "integrity" | "verification";
      label: string;
      headline: string;
      points: string[];
      codeTitle: string;
      codeLines: string[];
    }[];
    verificationTitle: string;
    verifiedLabel: string;
    verifiedItems: string[];
    pendingLabel: string;
    pendingItems: string[];
  };
  downloads: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sourceLive: string;
    sourceSnapshot: string;
    sourceLoading: string;
    sourceError: string;
    refreshButton: string;
    latestTag: string;
    publishedOn: string;
    compatibility: string;
    fileSize: string;
    sha256Label: string;
    copiedLabel: string;
    copyLabel: string;
    allReleases: string;
    checksumsLink: string;
    unavailableTitle: string;
    unavailableDescription: string;
    windows: {
      title: string;
      subtitle: string;
      compatibilityText: string;
      nsisLabel: string;
      nsisBadge: string;
      msiLabel: string;
      portableLabel: string;
      portableAction: string;
      assetMissing: string;
    };
    android: {
      title: string;
      subtitle: string;
      compatibilityText: string;
      recommendedBadge: string;
      downloadPrimary: string;
      otherAbis: string;
      sideloadNote: string;
      assetMissing: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    tagline: string;
    formerlyNote: string;
    reposHeading: string;
    releasesHeading: string;
    docsHeading: string;
    desktopRepo: string;
    mobileRepo: string;
    websiteRepo: string;
    desktopDocs: string;
    mobileDocs: string;
    desktopReleases: string;
    mobileReleases: string;
    orgProfile: string;
    versionLabel: string;
    versionFallback: string;
    copyright: string;
    noTelemetry: string;
  };
}
