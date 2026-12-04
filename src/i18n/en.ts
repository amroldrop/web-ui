import type { TranslationContent } from "./types";

export const en: TranslationContent = {
  meta: {
    title: "AmrolDrop (DropLink) — Direct Wireless File Transfer for Windows & Android",
    description:
      "Transfer files directly between Windows and Android over Windows Mobile Hotspot or local Wi-Fi. QR pairing, ephemeral ECDSA P-256 TLS pinning, SHA-256 verification, zero cloud.",
  },
  nav: {
    skipToContent: "Skip to content",
    primaryNavAriaLabel: "Primary navigation",
    mobileNavAriaLabel: "Mobile navigation",
    toggleMenuAriaLabel: "Toggle navigation menu",
    howItWorks: "How it works",
    capabilities: "Capabilities",
    security: "Security",
    downloads: "Downloads",
    faq: "FAQ",
    github: "GitHub",
    switchLangLabel: "فارسی",
    switchLangAriaLabel: "Switch language to Persian",
    switchThemeLabel: "Toggle color theme",
    formerly: "formerly DropLink",
  },
  hero: {
    badgePrefix: "Latest Release",
    badgeUnavailable: "Local Wi-Fi Direct • Zero Cloud",
    platformsLabel: "Windows & Android",
    headlineLine1: "Your devices. Direct link.",
    headlineLine2: "No cloud required.",
    subheadline:
      "AmrolDrop (formerly DropLink) pairs your Windows 10/11 PC and Android phone over Windows Mobile Hotspot or local Wi-Fi via QR code—streaming files both ways with pinned TLS and SHA-256 verification.",
    downloadWindows: "Download for Windows",
    downloadAndroid: "Download for Android",
    unavailableWindows: "View Windows Releases",
    unavailableAndroid: "View Android Releases",
    otherInstallersLink: "MSI / Portable / Android ABIs",
    viewReleases: "View all GitHub Releases",
    loadingVersion: "Checking GitHub Releases…",
    unavailableAsset: "Check GitHub Releases",
    honestyBanner:
      "Verified in automated desktop/mobile test suites and 1 GiB loopback TLS benchmarks; physical Windows Hotspot + Android hardware testing is still pending.",
    telemetryStrip: {
      transport: "Local HTTPS + WSS • TCP 52431",
      chunk: "256 KiB Bounded Streaming",
      pinning: "ECDSA P-256 SHA-256 Pinning",
      cloud: "0 Cloud Relays • 0 Accounts",
    },
  },
  simulator: {
    eyebrow: "Interactive Protocol Preview",
    title: "Direct Device-to-Device Bridge",
    directionWinToAndroid: "Windows → Android",
    directionAndroidToWin: "Android → Windows",
    pauseLabel: "Pause simulation",
    playLabel: "Play simulation",
    stagesAriaLabel: "Transfer stages",
    chunksBadge: "256 KiB chunks",
    shaOkBadge: "SHA-256 OK",
    outboundQueue: "Outbound queue",
    safUploadSource: "SAF Picker Upload",
    readyBadge: "READY",
    sendBadge: "SEND",
    recvBadge: "RECV",
    committedBadge: "COMMITTED",
    stages: [
      {
        id: "hotspot",
        label: "1. Hotspot & TLS",
        shortLabel: "TLS Ready",
        summary:
          "Windows WinRT starts or detects Mobile Hotspot, picks the active IPv4 adapter via GetAdaptersAddresses, and generates an ephemeral ECDSA P-256 cert.",
        metricLabel: "Host Endpoint",
        metricValue: "192.168.137.1:52431",
      },
      {
        id: "qr",
        label: "2. QR Pair & Pin",
        shortLabel: "Pinned",
        summary:
          "Android scans the 300s single-use QR payload, binds sockets to TRANSPORT_WIFI, and pins the 64-char SHA-256 DER fingerprint with trusted roots disabled.",
        metricLabel: "Pairing TTL",
        metricValue: "300s • Single-Use",
      },
      {
        id: "stream",
        label: "3. Stream Chunks",
        shortLabel: "Streaming",
        summary:
          "Files stream in bounded 256 KiB buffers without loading into RAM, reporting real-time speed and ETA over WebSocket /api/v1/events.",
        metricLabel: "Buffer Profile",
        metricValue: "256 KiB Async",
      },
      {
        id: "verified",
        label: "4. SHA-256 Commit",
        shortLabel: "Verified",
        summary:
          "Incremental SHA-256 matches X-File-Sha256. Windows atomically renames .part into the destination folder; Android commits directly via SAF.",
        metricLabel: "Integrity",
        metricValue: "sha256_verified: true",
      },
    ],
    windowsLabel: "Windows Host (Tauri + Rust)",
    androidLabel: "Android Client (Flutter + SAF)",
    hotspotActive: "Hotspot Adapter",
    tlsPinned: "TLS DER Pin",
    safTarget: "SAF Receive Tree",
    partFile: "Atomic .part Commit",
    shaVerified: "SHA-256 Verified",
    dpapiReady: "DPAPI Ready",
    keystoreAuth: "Keystore Auth",
  },
  howItWorks: {
    eyebrow: "Connection Workflow",
    title: "Four deterministic steps from cold start to file transfer.",
    subtitle:
      "Built around real Windows WinRT hotspot APIs and Android Scoped Storage—no legacy netsh hacks, no hardcoded IP assumptions, and no internet dependency for transfers.",
    topologyLabel: "Local Network Topology",
    steps: [
      {
        number: "01",
        title: "Start AmrolDrop on Windows",
        detail:
          "Launches the local Rust Axum HTTPS & WebSocket server, discovers active local IPv4 adapters dynamically, and generates a fresh ephemeral ECDSA P-256 certificate.",
        techNote: "GetAdaptersAddresses + rcgen + rustls",
      },
      {
        number: "02",
        title: "Enable Windows Mobile Hotspot",
        detail:
          "Starts tethering via WinRT NetworkOperatorTetheringManager (or opens Windows Hotspot settings in one click if offline) and lets you allow TCP port 52431 in Windows Defender Firewall.",
        techNote: "WinRT Tethering + UAC Firewall Rule",
      },
      {
        number: "03",
        title: "Scan the QR Code on Android",
        detail:
          "Connect your phone to the hotspot Wi-Fi and scan the QR code (or paste the JSON payload). Android binds sockets to Wi-Fi and pins the host certificate fingerprint.",
        techNote: "WifiNetworkBinder + SecurityContext(withTrustedRoots: false)",
      },
      {
        number: "04",
        title: "Transfer Files in Both Directions",
        detail:
          "Drag and drop files onto Windows or pick files on Android. Progress, MB/s speed, and ETA update live, and subsequent sessions reconnect without re-scanning.",
        techNote: "256 KiB Streaming + SAF + Keystore/DPAPI",
      },
    ],
  },
  capabilities: {
    eyebrow: "Implemented Architecture",
    title: "Engineered for predictable local transfers.",
    subtitle:
      "Every capability listed here corresponds directly to implemented modules in the desktop Rust/React and mobile Flutter/Kotlin repositories.",
    items: [
      {
        tag: "Streaming Engine",
        title: "Bounded 256 KiB Bidirectional Streams",
        description:
          "Multi-gigabyte files stream incrementally through 256 KiB async buffers (with 512 KiB Dart download coalescing) instead of buffering full files in RAM, enforcing pre-transfer disk space checks.",
        spec: "Default limit: 10 GiB • ~25 MB loopback RSS",
      },
      {
        tag: "Recovery",
        title: "Cancellation Cleanup & Byte-Range Resume",
        description:
          "HTTP Range (206 Partial Content) downloads and X-Offset upload resume recover interrupted streams, while CancellationToken cleans up incomplete .part files and aborted SAF documents.",
        spec: "HTTP Range + X-Offset + Atomic .part",
      },
      {
        tag: "Hotspot & LAN",
        title: "Dynamic IPv4 & Adaptive Adapter Watcher",
        description:
          "Ranks hotspot virtual adapters ahead of VPN, Hyper-V, and WSL tunnels and polls for IP changes every 3s while unpaired (12s while connected), updating the QR payload automatically.",
        spec: "Never hardcodes 192.168.137.1",
      },
      {
        tag: "Android Storage",
        title: "Native Kotlin Storage Access Framework",
        description:
          "Writes incoming files directly to your chosen Android folder via ACTION_OPEN_DOCUMENT_TREE without requesting broad storage or background location permissions.",
        spec: "SafStorageHandler.kt • 4 minimal permissions",
      },
      {
        tag: "Identity",
        title: "QR-Free Reconnection & Instant Revocation",
        description:
          "After initial QR pairing, devices authenticate with rotating reconnect secrets encrypted at rest via Windows DPAPI and Android Keystore—and can be revoked in one click.",
        spec: "POST /api/v1/reconnect • DELETE /api/v1/devices/{id}",
      },
      {
        tag: "Integrity",
        title: "Streaming SHA-256 & Path Traversal Defense",
        description:
          "Both endpoints compute SHA-256 incrementally against X-File-Sha256, sanitize filenames against traversal or Windows reserved device names, and disambiguate duplicates.",
        spec: "sha256_verified • collision-safe naming",
      },
    ],
  },
  security: {
    eyebrow: "Privacy, Security & Verification",
    title: "Local-only trust anchored by physical proximity.",
    subtitle:
      "AmrolDrop does not upload files, tokens, or telemetry to any external server. Security rests on verifiable cryptographic primitives—presented without marketing exaggeration.",
    tabsAriaLabel: "Security architecture tabs",
    tabs: [
      {
        id: "tls",
        label: "Ephemeral TLS & Pinning",
        headline: "Fresh ECDSA P-256 certificate per session with strict DER pinning.",
        points: [
          "Windows generates an ephemeral ECDSA P-256 self-signed X.509 certificate at server startup with dynamic SANs for active local IPv4 addresses.",
          "Android creates a dart:io HttpClient using SecurityContext(withTrustedRoots: false) so no system CA can intercept or spoof the local session.",
          "The 64-character lowercase SHA-256 DER fingerprint embedded in the QR code is verified in constant time during the TLS handshake.",
        ],
        codeTitle: "mobile/lib/networking/tls_pinning.dart",
        codeLines: [
          "final context = SecurityContext(withTrustedRoots: false);",
          "final actual = sha256.convert(cert.der).toString().toLowerCase();",
          "var diff = 0;",
          "for (var i = 0; i < 64; i++) {",
          "  diff |= actual.codeUnitAt(i) ^ expected.codeUnitAt(i);",
          "}",
          "return diff == 0;",
        ],
      },
      {
        id: "pairing",
        label: "Pairing & Secret Storage",
        headline: "Single-use CSPRNG pairing tokens and encrypted credential persistence.",
        points: [
          "Each QR pairing session issues a 32-byte OsRng pairing token valid for 300 seconds and invalidated immediately after first use (HTTP 409 on replay).",
          "All token and reconnect_secret comparisons use constant-time equality (subtle::ConstantTimeEq) on the Rust host.",
          "Trusted credentials are encrypted at rest via Windows DPAPI (CryptProtectData) and Android Keystore (flutter_secure_storage).",
        ],
        codeTitle: "desktop/src-tauri/src/security/mod.rs",
        codeLines: [
          "PAIRING_TOKEN_TTL_SECS = 300; // single-use token_used guard",
          "auth_token = random_hex_32_bytes(&mut OsRng);",
          "reconnect_secret = random_hex_32_bytes(&mut OsRng);",
          "store_path = \"%LOCALAPPDATA%\\\\DropLink\\\\trusted_devices.dpapi\";",
        ],
      },
      {
        id: "integrity",
        label: "Integrity & Path Safety",
        headline: "Incremental SHA-256 verification and strict filesystem isolation.",
        points: [
          "Filenames containing slashes, '..', NUL bytes, or drive prefixes are rejected with HTTP 400 INVALID_FILENAME, and Windows reserved names (CON, NUL, COM1…) are neutralized.",
          "Canonicalized parent-directory checks ensure Windows writes stay strictly inside the user's configured destination folder.",
          "Uploads write to <name>.part until incremental SHA-256 matches X-File-Sha256; mismatches or cancellations delete incomplete .part or SAF documents.",
        ],
        codeTitle: "desktop/src-tauri/src/transfer/streaming.rs",
        codeLines: [
          "1. Check disk space via GetDiskFreeSpaceExW / StatFs",
          "2. Stream 256 KiB chunks to <unique_name>.part",
          "3. Update incremental Sha256 digest per chunk",
          "4. Verify constant-time digest == X-File-Sha256 -> atomic rename",
        ],
      },
      {
        id: "verification",
        label: "Test & Maturity Status",
        headline: "Clear boundary between verified tests and pending hardware field tests.",
        points: [
          "Desktop Rust backend passed 8/8 unit tests and 2/2 end-to-end pinned HTTPS + WebSocket integration tests.",
          "Simulated 1 GiB loopback TLS + SHA-256 benchmark measured 488.03 MB/s upload and 691.31 MB/s download at 24.96 MB peak RSS.",
          "Desktop React UI passed 16/16 Vitest tests; Android Flutter passed flutter analyze (0 issues) and 18/18 tests, with split/universal release APKs built.",
          "Physical over-the-air Windows Mobile Hotspot + Android hardware transfers have not yet been executed and remain to be validated on physical devices.",
        ],
        codeTitle: "Verification Ledger (Current Build)",
        codeLines: [
          "desktop/src-tauri : cargo test (8 unit + 2 integration PASS)",
          "desktop/ui        : vitest run (16/16 PASS)",
          "mobile/flutter    : flutter analyze (0 issues) & test (18/18 PASS)",
          "physical hotspot  : PENDING physical Android-to-Windows test",
        ],
      },
    ],
    verificationTitle: "Engineering Transparency",
    verifiedLabel: "Verified Locally",
    verifiedItems: [
      "Pinned ECDSA P-256 HTTPS + WSS integration tests",
      "1 GiB loopback TLS + SHA-256 streaming benchmark",
      "Desktop Vitest (16/16) & Flutter test suite (18/18)",
    ],
    pendingLabel: "Pending Hardware Validation",
    pendingItems: [
      "Live over-the-air Windows Mobile Hotspot + physical Android Wi-Fi test",
      "Release APKs currently use the Android debug keystore for sideloading",
    ],
  },
  downloads: {
    eyebrow: "Official GitHub Releases",
    title: "Download AmrolDrop",
    subtitle:
      "Artifacts are resolved directly from the published amroldrop/desktop and amroldrop/mobile GitHub Releases—never debug builds and never fabricated links.",
    sourceLive: "Synced live from GitHub Releases API",
    sourceSnapshot: "Loaded from build-time GitHub Releases snapshot",
    sourceLoading: "Fetching latest published releases from GitHub…",
    sourceError: "GitHub API unavailable — showing fallback or direct release links",
    refreshButton: "Refresh",
    latestTag: "Release",
    publishedOn: "Published",
    compatibility: "Compatibility",
    fileSize: "Size",
    sha256Label: "SHA-256",
    copiedLabel: "Copied",
    copyLabel: "Copy SHA-256",
    allReleases: "All GitHub Releases",
    checksumsLink: "SHA256SUMS.txt",
    unavailableTitle: "Release artifact currently unavailable",
    unavailableDescription:
      "We could not retrieve a published download asset for this platform right now. Visit the GitHub Releases page directly.",
    windows: {
      title: "Windows Desktop",
      subtitle: "Tauri 2 + Rust HTTPS/WSS Host",
      compatibilityText: "Windows 10 / 11 (x64) • Requires Microsoft Edge WebView2 Runtime",
      nsisLabel: "Download NSIS Installer (.exe)",
      nsisBadge: "Recommended",
      msiLabel: "Download MSI Installer (.msi)",
      portableLabel: "Portable Executable (.exe)",
      portableAction: "Download .exe",
      assetMissing: "Installer asset not found in latest release",
    },
    android: {
      title: "Android Mobile",
      subtitle: "Flutter + Kotlin Storage Access Framework",
      compatibilityText:
        "Android (arm64-v8a recommended for modern phones; armeabi-v7a, x86_64 & Universal also available)",
      recommendedBadge: "Recommended",
      downloadPrimary: "Download Android APK",
      otherAbis: "Other Android architectures",
      sideloadNote:
        "Sideloading note: Release APKs are currently signed with the Android debug keystore for testing. Enable 'Install unknown apps' or install via adb install -r.",
      assetMissing: "Release APK not found in latest release",
    },
  },
  faq: {
    eyebrow: "Questions & Diagnostics",
    title: "Frequently asked questions.",
    subtitle:
      "Practical answers grounded in how Windows Mobile Hotspot, Android SAF, and local TLS pinning behave in practice.",
    items: [
      {
        question: "Does AmrolDrop (DropLink) need an internet connection?",
        answer:
          "No internet connection is needed for transferring files—everything travels directly over your local Wi-Fi or Windows Mobile Hotspot. Note that on some completely offline Windows PCs without any active network profile, Windows' WinRT API may prevent starting Mobile Hotspot programmatically; in that case, click 'Open Windows Settings' inside AmrolDrop to toggle Mobile Hotspot manually.",
      },
      {
        question: "Do both devices need to be on the same network?",
        answer:
          "Yes. Connect your Android phone to your PC's Windows Mobile Hotspot (or connect both devices to the same local Wi-Fi network). On Android, AmrolDrop uses WifiNetworkBinder to bind sockets to TRANSPORT_WIFI so cellular data does not hijack a hotspot that has no internet access.",
      },
      {
        question: "How does QR pairing work?",
        answer:
          "When you start the host on Windows, it generates an ephemeral ECDSA P-256 certificate and a single-use, 300-second pairing token. The QR code carries the host IP, port, session ID, pairing token, and the certificate's 64-character SHA-256 fingerprint. After scanning once, both devices store a rotated reconnect secret (in Windows DPAPI and Android Keystore) so future sessions can reconnect without scanning again.",
      },
      {
        question: "Is my data uploaded to a server?",
        answer:
          "No. AmrolDrop has no cloud backend, no relay servers, no user accounts, and no analytics or telemetry. Bytes stream directly between your Windows machine and your Android phone over local HTTPS and WebSockets.",
      },
      {
        question: "Can I transfer files in both directions?",
        answer:
          "Yes. You can drag and drop or pick files on Windows to send them to your Android phone's selected Storage Access Framework folder, and you can pick files on Android to upload them directly to your Windows destination folder.",
      },
      {
        question: "What happens if a transfer is interrupted?",
        answer:
          "AmrolDrop supports HTTP Range (206 Partial Content) for downloads and X-Offset upload resume. If you cancel a transfer or a SHA-256 checksum fails to match, Windows deletes the temporary .part file and Android removes the incomplete SAF document via DocumentsContract.deleteDocument so corrupted files are never left behind.",
      },
      {
        question: "How do I install the Android APK?",
        answer:
          "Download the arm64-v8a release APK (recommended for almost all modern Android phones) or the Universal APK from the Downloads section, open it on your phone, and allow 'Install unknown apps' for your browser or file manager—or install via ADB with adb install -r. Note that current v0.2.0 release APKs are signed with the Android debug keystore for sideloading.",
      },
      {
        question: "Why does Windows Firewall request permission?",
        answer:
          "AmrolDrop listens locally on TCP port 52431 (configurable in Settings). Windows Mobile Hotspot connections default to the Public firewall profile, which blocks inbound connections unless explicitly permitted. AmrolDrop includes a one-click 'Allow in Firewall' button that uses a UAC prompt to create the inbound TCP rule so your phone can reach your PC.",
      },
    ],
  },
  footer: {
    tagline:
      "Direct, local-network wireless file transfer between Windows 10/11 and Android. Zero cloud, zero accounts.",
    formerlyNote: "AmrolDrop (formerly DropLink)",
    reposHeading: "Repositories",
    releasesHeading: "Releases",
    docsHeading: "Documentation",
    desktopRepo: "Windows Desktop (amroldrop/desktop)",
    mobileRepo: "Android Mobile (amroldrop/mobile)",
    websiteRepo: "Website (amroldrop/web-ui)",
    desktopDocs: "Desktop README & Docs",
    mobileDocs: "Android README & Docs",
    desktopReleases: "Windows Releases",
    mobileReleases: "Android Releases",
    orgProfile: "AmrolDrop on GitHub",
    versionLabel: "Latest published tags",
    versionFallback: "See GitHub Releases",
    copyright: "© 2026 AmrolDrop Project. Built directly from verified source repositories.",
    noTelemetry: "This website uses no tracking cookies or third-party analytics.",
  },
};
