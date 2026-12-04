import type { TranslationContent } from "./types";

export const fa: TranslationContent = {
  meta: {
    title: "AmrolDrop (DropLink) — انتقال مستقیم و بی‌سیم فایل بین ویندوز و اندروید",
    description:
      "انتقال سریع و آفلاین فایل بین ویندوز و اندروید از طریق Mobile Hotspot ویندوز یا وای‌فای محلی؛ جفت‌سازی با QR، پینینگ TLS (ECDSA P-256) و راستی‌آزمایی SHA-256 بدون سرور ابری.",
  },
  nav: {
    skipToContent: "پرش به محتوا",
    primaryNavAriaLabel: "ناوبری اصلی",
    mobileNavAriaLabel: "ناوبری موبایل",
    toggleMenuAriaLabel: "باز و بسته کردن منو",
    howItWorks: "نحوه کار",
    capabilities: "قابلیت‌ها",
    security: "امنیت",
    downloads: "دانلود",
    faq: "سوالات متداول",
    github: "گیت‌هاب",
    switchLangLabel: "English",
    switchLangAriaLabel: "تغییر زبان به انگلیسی",
    switchThemeLabel: "تغییر تم روشن/تاریک",
    formerly: "سابقاً DropLink",
  },
  hero: {
    badgePrefix: "آخرین نسخه منتشرشده",
    badgeUnavailable: "ارتباط مستقیم محلی • بدون ابر",
    platformsLabel: "ویندوز و اندروید",
    headlineLine1: "دستگاه‌های شما. اتصال مستقیم.",
    headlineLine2: "بدون نیاز به ابر و اینترنت.",
    subheadline:
      "AmrolDrop (سابقاً DropLink) رایانه ویندوز ۱۰/۱۱ و گوشی اندرویدی شما را از طریق Mobile Hotspot ویندوز یا وای‌فای محلی با اسکن QR متصل می‌کند و فایل‌ها را دوطرفه با گواهی پین‌شده TLS و راستی‌آزمایی SHA-256 منتقل می‌نماید.",
    downloadWindows: "دانلود برای ویندوز",
    downloadAndroid: "دانلود برای اندروید",
    unavailableWindows: "مشاهده نسخه‌های ویندوز",
    unavailableAndroid: "مشاهده نسخه‌های اندروید",
    otherInstallersLink: "نسخه‌های MSI، پرتابل و معماری‌های اندروید",
    viewReleases: "مشاهده همه نسخه‌ها در گیت‌هاب",
    loadingVersion: "در حال دریافت اطلاعات نسخه از گیت‌هاب…",
    unavailableAsset: "مشاهده در گیت‌هاب",
    honestyBanner:
      "تست‌های خودکار دسکتاپ/موبایل و بنچمارک لوپ‌بک ۱ گیگابایتی با TLS به‌صورت محلی با موفقیت اجرا شده‌اند؛ آزمون میدانی روی هات‌اسپات و گوشی اندروید فیزیکی هنوز در انتظار اجراست.",
    telemetryStrip: {
      transport: "HTTPS + WSS محلی • پورت 52431",
      chunk: "استریم ۲۵۶ کیلوبایتی",
      pinning: "پینینگ ECDSA P-256 / SHA-256",
      cloud: "۰ سرور ابری • ۰ حساب کاربری",
    },
  },
  simulator: {
    eyebrow: "پیش‌نمایش تعاملی پروتکل",
    title: "پل مستقیم بین دو دستگاه",
    directionWinToAndroid: "ویندوز ← اندروید",
    directionAndroidToWin: "اندروید ← ویندوز",
    pauseLabel: "توقف شبیه‌سازی",
    playLabel: "ادامه شبیه‌سازی",
    stagesAriaLabel: "مراحل انتقال فایل",
    chunksBadge: "256 KiB chunks",
    shaOkBadge: "SHA-256 OK",
    outboundQueue: "صف ارسال",
    safUploadSource: "انتخاب فایل از SAF",
    readyBadge: "آماده",
    sendBadge: "ارسال",
    recvBadge: "دریافت",
    committedBadge: "ثبت‌شده",
    stages: [
      {
        id: "hotspot",
        label: "۱. هات‌اسپات و TLS",
        shortLabel: "TLS آماده",
        summary:
          "ویندوز از طریق WinRT هات‌اسپات را فعال یا شناسایی می‌کند، آداپتور فعال IPv4 را با GetAdaptersAddresses می‌یابد و یک گواهی موقت ECDSA P-256 می‌سازد.",
        metricLabel: "نشانی میزبان",
        metricValue: "192.168.137.1:52431",
      },
      {
        id: "qr",
        label: "۲. اسکن QR و پینینگ",
        shortLabel: "پین‌شده",
        summary:
          "اندروید کد QR یک‌بارمصرف (اعتبار ۳۰۰ ثانیه) را اسکن کرده، سوکت را روی TRANSPORT_WIFI قفل می‌کند و اثرانگشت ۶۴ کاراکتری SHA-256 گواهی را پین می‌نماید.",
        metricLabel: "اعتبار توکن",
        metricValue: "۳۰۰ ثانیه • یک‌بارمصرف",
      },
      {
        id: "stream",
        label: "۳. استریم بافرشده",
        shortLabel: "در حال انتقال",
        summary:
          "فایل‌ها با بافرهای محدود ۲۵۶ کیلوبایتی بدون بارگذاری کامل در رم استریم می‌شوند و سرعت و زمان باقی‌مانده از طریق WebSocket گزارش می‌گردد.",
        metricLabel: "اندازه بافر",
        metricValue: "256 KiB Async",
      },
      {
        id: "verified",
        label: "۴. تایید SHA-256",
        shortLabel: "تاییدشده",
        summary:
          "هش تدریجی SHA-256 با X-File-Sha256 تطبیق داده می‌شود؛ ویندوز فایل .part را به‌صورت اتمیک تغییر نام می‌دهد و اندروید فایل را در پوشه SAF ذخیره می‌کند.",
        metricLabel: "سلامت فایل",
        metricValue: "sha256_verified: true",
      },
    ],
    windowsLabel: "میزبان ویندوز (Tauri + Rust)",
    androidLabel: "کلاینت اندروید (Flutter + SAF)",
    hotspotActive: "آداپتور هات‌اسپات",
    tlsPinned: "پین گواهی TLS",
    safTarget: "پوشه دریافت SAF",
    partFile: "ثبت اتمیک .part",
    shaVerified: "تاییدشده با SHA-256",
    dpapiReady: "ذخیره در DPAPI",
    keystoreAuth: "احراز هویت Keystore",
  },
  howItWorks: {
    eyebrow: "فرآیند اتصال",
    title: "چهار گام شفاف از اجرا تا انتقال فایل.",
    subtitle:
      "طراحی‌شده بر پایه APIهای رسمی WinRT در ویندوز و Storage Access Framework در اندروید؛ بدون ترفندهای منسوخ netsh و بدون فرض IP ثابت.",
    topologyLabel: "توپولوژی شبکه محلی",
    steps: [
      {
        number: "01",
        title: "اجرای AmrolDrop روی ویندوز",
        detail:
          "سرور محلی HTTPS و WebSocket مبتنی بر Rust Axum راه‌اندازی می‌شود، آداپتورهای فعال IPv4 به‌صورت پویا شناسایی می‌شوند و گواهی موقت ECDSA P-256 تولید می‌گردد.",
        techNote: "GetAdaptersAddresses + rcgen + rustls",
      },
      {
        number: "02",
        title: "فعال‌سازی Windows Mobile Hotspot",
        detail:
          "هات‌اسپات ویندوز از طریق WinRT NetworkOperatorTetheringManager روشن می‌شود (یا در حالت آفلاین تنظیمات ویندوز با یک کلیک باز می‌شود) و امکان باز کردن پورت TCP 52431 در فایروال وجود دارد.",
        techNote: "WinRT Tethering + قاعده فایروال UAC",
      },
      {
        number: "03",
        title: "اسکن کد QR با گوشی اندروید",
        detail:
          "گوشی را به وای‌فای هات‌اسپات متصل کرده و کد QR را اسکن (یا JSON را جای‌گذاری) کنید. اندروید سوکت را به شبکه وای‌فای مقید کرده و گواهی میزبان را پین می‌کند.",
        techNote: "WifiNetworkBinder + SecurityContext(withTrustedRoots: false)",
      },
      {
        number: "04",
        title: "انتقال دوطرفه فایل‌ها",
        detail:
          "فایل‌ها را روی پنجره ویندوز رها کنید یا از اندروید انتخاب نمایید. سرعت لحظه‌ای (MB/s) و زمان باقی‌مانده نمایش داده می‌شود و اتصال‌های بعدی بدون نیاز به اسکن مجدد برقرار می‌شوند.",
        techNote: "استریم 256 KiB + SAF + Keystore/DPAPI",
      },
    ],
  },
  capabilities: {
    eyebrow: "معماری پیاده‌سازی‌شده",
    title: "طراحی‌شده برای انتقال محلی پایدار و قابل پیش‌بینی.",
    subtitle:
      "تمامی ویژگی‌های زیر مستقیماً در کد منبع مخازن دسکتاپ (Rust/React) و موبایل (Flutter/Kotlin) پیاده‌سازی شده‌اند.",
    items: [
      {
        tag: "موتور استریم",
        title: "استریم دوطرفه با بافر ۲۵۶ کیلوبایتی",
        description:
          "فایل‌های چندگیگابایتی بدون اشغال رم از طریق بافرهای غیرهمگام ۲۵۶ کیلوبایتی (و تجمیع ۵۱۲ کیلوبایتی در دارت) منتقل می‌شوند و فضای آزاد دیسک پیش از انتقال بررسی می‌شود.",
        spec: "سقف پیش‌فرض: ۱۰ GiB • مصرف رم ~۲۵ MB در تست لوپ‌بک",
      },
      {
        tag: "بازیابی و لغو",
        title: "ادامه انتقال و پاک‌سازی خودکار در لغو",
        description:
          "دریافت با HTTP Range (206 Partial Content) و ادامه آپلود با X-Offset پشتیبانی می‌شود؛ هنگام لغو یا خطا، فایل‌های موقت .part در ویندوز و سند ناقص SAF در اندروید پاک می‌شوند.",
        spec: "HTTP Range + X-Offset + پاک‌سازی خودکار",
      },
      {
        tag: "شبکه و هات‌اسپات",
        title: "کشف پویا IPv4 و پایشگر تغییر آداپتور",
        description:
          "آداپتور هات‌اسپات در اولویت بالاتر از تانل‌های VPN، Hyper-V و WSL قرار می‌گیرد و تغییر IP هر ۳ ثانیه (قبل از جفت‌سازی) یا ۱۲ ثانیه بررسی و در QR به‌روزرسانی می‌شود.",
        spec: "بدون وابستگی به آدرس ثابت 192.168.137.1",
      },
      {
        tag: "ذخیره‌سازی اندروید",
        title: "پشتیبانی بومی کاتلین از Storage Access Framework",
        description:
          "فایل‌های ورودی مستقیماً در پوشه انتخابی کاربر (ACTION_OPEN_DOCUMENT_TREE) نوشته می‌شوند و نیازی به مجوزهای گسترده حافظه یا دسترسی موقعیت مکانی نیست.",
        spec: "SafStorageHandler.kt • تنها ۴ مجوز حداقلی",
      },
      {
        tag: "هویت دستگاه",
        title: "اتصال مجدد بدون QR و لغو دسترسی فوری",
        description:
          "پس از اولین جفت‌سازی، کلید چرخشی reconnect_secret در Windows DPAPI و Android Keystore ذخیره می‌شود و هر دستگاه را می‌توان با یک کلیک لغو دسترسی کرد.",
        spec: "POST /api/v1/reconnect • DELETE /api/v1/devices/{id}",
      },
      {
        tag: "سلامت داده",
        title: "راستی‌آزمایی تدریجی SHA-256 و ایمنی مسیر",
        description:
          "هش SHA-256 هم‌زمان با استریم محاسبه و با X-File-Sha256 مقایسه می‌شود؛ نام فایل‌ها در برابر دست‌کاری مسیر و نام‌های رزروشده ویندوز پاک‌سازی می‌گردد.",
        spec: "sha256_verified • نام‌گذاری بدون تداخل",
      },
    ],
  },
  security: {
    eyebrow: "حریم خصوصی، امنیت و شفافیت آزمون",
    title: "اعتماد محلی متکی بر مجاورت فیزیکی.",
    subtitle:
      "AmrolDrop هیچ فایل، توکن یا داده‌ای را به سرور خارجی ارسال نمی‌کند. امنیت بر سازوکارهای رمزنگاری قابل بررسی بنا شده و بدون ادعاهای اغراق‌آمیز بیان می‌شود.",
    tabsAriaLabel: "بخش‌های معماری امنیتی",
    tabs: [
      {
        id: "tls",
        label: "گواهی موقت TLS و پینینگ",
        headline: "گواهی موقت ECDSA P-256 در هر نشست با پینینگ سخت‌گیرانه DER.",
        points: [
          "ویندوز در زمان شروع سرور یک گواهی خودامضای موقت ECDSA P-256 همراه با SANهای پویا برای نشانی‌های محلی IPv4 تولید می‌کند.",
          "اندروید کلاینت HttpClient را با SecurityContext(withTrustedRoots: false) می‌سازد تا هیچ گواهی ریشه سیستمی نتواند نشست محلی را دور بزند.",
          "اثرانگشت ۶۴ کاراکتری SHA-256 گواهی DER که در کد QR قرار دارد، هنگام دست‌تکان TLS به‌صورت زمان‌ثابت بررسی می‌شود.",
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
        label: "جفت‌سازی و نگهداری کلیدها",
        headline: "توکن‌های یک‌بارمصرف CSPRNG و ذخیره‌سازی رمزنگاری‌شده.",
        points: [
          "هر نشست QR یک توکن ۳۲ بایتی از OsRng با اعتبار ۳۰۰ ثانیه صادر می‌کند که پس از اولین مصرف فوراً باطل می‌شود (پاسخ HTTP 409 در تکرار).",
          "تمامی مقایسه‌های توکن و reconnect_secret در سرور Rust با الگوریتم زمان‌ثابت (subtle::ConstantTimeEq) انجام می‌شود.",
          "اطلاعات دستگاه‌های مورد اعتماد در Windows DPAPI و Android Keystore نگهداری می‌گردد.",
        ],
        codeTitle: "desktop/src-tauri/src/security/mod.rs",
        codeLines: [
          "PAIRING_TOKEN_TTL_SECS = 300; // توکن یک‌بارمصرف",
          "auth_token = random_hex_32_bytes(&mut OsRng);",
          "reconnect_secret = random_hex_32_bytes(&mut OsRng);",
          "store_path = \"%LOCALAPPDATA%\\\\DropLink\\\\trusted_devices.dpapi\";",
        ],
      },
      {
        id: "integrity",
        label: "سلامت فایل و ایمنی مسیر",
        headline: "بررسی پیوسته SHA-256 و ایزوله‌سازی کامل پوشه مقصد.",
        points: [
          "نام‌های دارای اسلش، «..»، بایت NUL یا پیشوند درایو با خطای HTTP 400 INVALID_FILENAME رد می‌شوند و نام‌های رزروشده ویندوز ایمن‌سازی می‌گردند.",
          "بررسی مسیر کانونیکال تضمین می‌کند فایل‌های دریافتی در ویندوز هرگز خارج از پوشه مقصد ذخیره نشوند.",
          "آپلودها ابتدا در فایل .part نوشته شده و تنها پس از تطابق SHA-256 به نام نهایی تغییر نام می‌یابند؛ در صورت لغو یا خطا پاک می‌شوند.",
        ],
        codeTitle: "desktop/src-tauri/src/transfer/streaming.rs",
        codeLines: [
          "1. بررسی فضای آزاد دیسک با GetDiskFreeSpaceExW / StatFs",
          "2. نوشتن تکه‌های ۲۵۶ کیلوبایتی در فایل موقت .part",
          "3. به‌روزرسانی تدریجی هش Sha256 برای هر قطعه",
          "4. تطبیق زمان‌ثابت با X-File-Sha256 و ثبت اتمیک فایل",
        ],
      },
      {
        id: "verification",
        label: "وضعیت آزمون و بلوغ",
        headline: "مرز شفاف بین آزمون‌های تاییدشده و آزمون سخت‌افزار واقعی.",
        points: [
          "بک‌اند Rust ویندوز ۸/۸ تست واحد و ۲/۲ تست یکپارچه HTTPS پین‌شده + WebSocket را با موفقیت گذرانده است.",
          "بنچمارک لوپ‌بک ۱ گیگابایتی با TLS واقعی و SHA-256 سرعت ۴۸۸.۰۳ MB/s در آپلود و ۶۹۱.۳۱ MB/s در دانلود با مصرف رم ۲۴.۹۶ MB را ثبت کرده است.",
          "رابط دسکتاپ ۱۶/۱۶ تست Vitest و کلاینت اندروید ۱۸/۱۸ تست Flutter و تحلیل استاتیک بدون خطا را گذرانده و APKهای نهایی ساخته شده‌اند.",
          "آزمون واقعی انتقال بی‌سیم بین گوشی اندروید فیزیکی و Windows Mobile Hotspot هنوز روی سخت‌افزار اجرا نشده است.",
        ],
        codeTitle: "گزارش وضعیت آزمون (نسخه فعلی)",
        codeLines: [
          "desktop/src-tauri : cargo test (8 unit + 2 integration PASS)",
          "desktop/ui        : vitest run (16/16 PASS)",
          "mobile/flutter    : flutter analyze (0 issues) & test (18/18 PASS)",
          "physical hotspot  : در انتظار آزمون روی گوشی و ویندوز واقعی",
        ],
      },
    ],
    verificationTitle: "شفافیت مهندسی",
    verifiedLabel: "تاییدشده در محیط آزمون",
    verifiedItems: [
      "تست‌های یکپارچه HTTPS پین‌شده (ECDSA P-256) و WebSocket",
      "بنچمارک لوپ‌بک ۱ گیگابایتی با TLS و SHA-256",
      "تست‌های دسکتاپ Vitest (16/16) و فلاتر (18/18)",
    ],
    pendingLabel: "در انتظار آزمون سخت‌افزار واقعی",
    pendingItems: [
      "آزمون میدانی هات‌اسپات ویندوز با گوشی اندروید فیزیکی",
      "APKهای فعلی برای نصب مستقیم با debug keystore امضا شده‌اند",
    ],
  },
  downloads: {
    eyebrow: "انتشارهای رسمی گیت‌هاب",
    title: "دانلود AmrolDrop",
    subtitle:
      "تمامی فایل‌های نصب مستقیماً از انتشارهای رسمی مخازن amroldrop/desktop و amroldrop/mobile در گیت‌هاب دریافت می‌شوند؛ بدون بیلد دیباگ و بدون لینک جعلی.",
    sourceLive: "همگام‌سازی زنده از API گیت‌هاب",
    sourceSnapshot: "بارگذاری از اسنپ‌شات زمان ساخت از گیت‌هاب",
    sourceLoading: "در حال دریافت آخرین نسخه از گیت‌هاب…",
    sourceError: "دسترسی به API گیت‌هاب برقرار نشد — نمایش لینک‌های جایگزین",
    refreshButton: "به‌روزرسانی",
    latestTag: "نسخه",
    publishedOn: "تاریخ انتشار",
    compatibility: "سازگاری",
    fileSize: "حجم",
    sha256Label: "SHA-256",
    copiedLabel: "کپی شد",
    copyLabel: "کپی SHA-256",
    allReleases: "همه نسخه‌ها در گیت‌هاب",
    checksumsLink: "فایل ‎SHA256SUMS.txt",
    unavailableTitle: "فایل دانلود در حال حاضر در دسترس نیست",
    unavailableDescription:
      "دریافت فایل نصب برای این پلتفرم با خطا روبه‌رو شد یا فایلی منتشر نشده است. لطفاً مستقیماً صفحه Releases گیت‌هاب را بررسی کنید.",
    windows: {
      title: "نسخه ویندوز",
      subtitle: "میزبان دسکتاپ Tauri 2 + Rust",
      compatibilityText: "ویندوز ۱۰ و ۱۱ (۶۴ بیتی x64) • نیازمند Microsoft Edge WebView2 Runtime",
      nsisLabel: "دانلود نصب‌کننده NSIS (‎.exe)",
      nsisBadge: "پیشنهادی",
      msiLabel: "دانلود بسته نصبی MSI (‎.msi)",
      portableLabel: "نسخه پرتابل (‎.exe)",
      portableAction: "دانلود ‎.exe",
      assetMissing: "فایل نصب‌کننده در آخرین نسخه یافت نشد",
    },
    android: {
      title: "نسخه اندروید",
      subtitle: "اپلیکیشن Flutter + کاتلین SAF",
      compatibilityText:
        "اندروید (نسخه arm64-v8a برای اغلب گوشی‌های جدید؛ نسخه‌های armeabi-v7a، x86_64 و Universal نیز موجود است)",
      recommendedBadge: "پیشنهادی",
      downloadPrimary: "دانلود فایل APK اندروید",
      otherAbis: "سایر معماری‌های اندروید",
      sideloadNote:
        "نکته نصب: APKهای نسخه فعلی برای نصب مستقیم با Android debug keystore امضا شده‌اند. گزینه «Install unknown apps» را فعال کنید یا با adb install -r نصب نمایید.",
      assetMissing: "فایل APK نهایی در آخرین نسخه یافت نشد",
    },
  },
  faq: {
    eyebrow: "سوالات متداول و عیب‌یابی",
    title: "پاسخ به پرسش‌های رایج.",
    subtitle:
      "توضیحات دقیق بر پایه رفتار واقعی Windows Mobile Hotspot، فایروال ویندوز و Storage Access Framework اندروید.",
    items: [
      {
        question: "آیا AmrolDrop (DropLink) به اتصال اینترنت نیاز دارد؟",
        answer:
          "برای انتقال فایل هیچ نیازی به اینترنت نیست و تمام داده‌ها به‌صورت محلی بین گوشی و رایانه جابه‌جا می‌شوند. با این حال در برخی رایانه‌های ویندوزی کاملاً آفلاین که هیچ پروفایل شبکه فعالی ندارند، ممکن است API ویندوز اجازه روشن کردن خودکار Mobile Hotspot را ندهد؛ در این حالت می‌توانید با دکمه «Open Windows Settings» در برنامه، هات‌اسپات را به‌صورت دستی روشن کنید.",
      },
      {
        question: "آیا هر دو دستگاه باید به یک شبکه متصل باشند؟",
        answer:
          "بله. گوشی اندروید باید به هات‌اسپات ویندوز (یا هر دو دستگاه به یک شبکه وای‌فای مشترک) متصل باشند. در اندروید، AmrolDrop از WifiNetworkBinder برای اتصال سوکت‌ها به TRANSPORT_WIFI استفاده می‌کند تا اینترنت سیم‌کارت مسیر شبکه محلی بدون اینترنت را منحرف نکند.",
      },
      {
        question: "جفت‌سازی با کد QR چگونه کار می‌کند؟",
        answer:
          "هنگام شروع سرور روی ویندوز، یک گواهی موقت ECDSA P-256 و یک توکن یک‌بارمصرف با اعتبار ۳۰۰ ثانیه ساخته می‌شود. کد QR شامل نشانی IP میزبان، پورت، شناسه نشست، توکن و اثرانگشت ۶۴ کاراکتری SHA-256 گواهی است. پس از اسکن اول، کلید چرخشی اتصال مجدد در DPAPI ویندوز و Keystore اندروید ذخیره می‌شود تا در دفعات بعدی نیازی به اسکن دوباره نباشد.",
      },
      {
        question: "آیا داده‌های من روی سروری آپلود می‌شوند؟",
        answer:
          "خیر. هیچ سرور ابری، رله میانی، حساب کاربری یا ردیابی آماری وجود ندارد. فایل‌ها مستقیماً از طریق HTTPS و WebSocket محلی بین دو دستگاه شما منتقل می‌شوند.",
      },
      {
        question: "آیا امکان انتقال فایل در هر دو جهت وجود دارد؟",
        answer:
          "بله. می‌توانید فایل‌ها را روی پنجره ویندوز بکشید و رها کنید تا به پوشه SAF گوشی اندروید ارسال شوند، و همچنین از گوشی اندروید فایل انتخاب کرده و مستقیم به پوشه مقصد در ویندوز بفرستید.",
      },
      {
        question: "اگر انتقال فایل نیمه‌کاره بماند یا قطع شود چه اتفاقی می‌افتد؟",
        answer:
          "AmrolDrop از HTTP Range (206 Partial Content) برای ادامه دانلود و از سرآیند X-Offset برای ادامه آپلود پشتیبانی می‌کند. در صورت لغو یا عدم تطابق SHA-256، فایل موقت .part در ویندوز و سند ناقص SAF در اندروید به‌طور خودکار پاک می‌شوند تا فایل خراب باقی نماند.",
      },
      {
        question: "فایل APK اندروید را چگونه نصب کنم؟",
        answer:
          "نسخه arm64-v8a (مناسب تقریباً همه گوشی‌های امروزی) یا نسخه Universal را از بخش دانلود دریافت کرده و با فعال کردن «Install unknown apps» یا از طریق دستور adb install -r نصب کنید. توجه داشته باشید که APKهای فعلی نسخه v0.2.0 با debug keystore برای نصب مستقیم امضا شده‌اند.",
      },
      {
        question: "چرا فایروال ویندوز درخواست مجوز می‌دهد؟",
        answer:
          "AmrolDrop به‌طور پیش‌فرض روی پورت محلی TCP 52431 گوش می‌دهد. شبکه Mobile Hotspot در ویندوز به‌صورت پیش‌فرض روی پروفایل Public قرار می‌گیرد که ترافیک ورودی را می‌بندد. دکمه «Allow in Firewall» در برنامه با یک تایید UAC، قاعده مجاز بودن پورت را در Windows Defender Firewall ثبت می‌کند تا گوشی بتواند به رایانه متصل شود.",
      },
    ],
  },
  footer: {
    tagline:
      "انتقال مستقیم و آفلاین فایل بین ویندوز ۱۰/۱۱ و اندروید در شبکه محلی؛ بدون سرور ابری و بدون حساب کاربری.",
    formerlyNote: "AmrolDrop (سابقاً DropLink)",
    reposHeading: "مخازن کد منبع",
    releasesHeading: "انتشارها",
    docsHeading: "مستندات",
    desktopRepo: "دسکتاپ ویندوز (amroldrop/desktop)",
    mobileRepo: "اپلیکیشن اندروید (amroldrop/mobile)",
    websiteRepo: "وب‌سایت (amroldrop/web-ui)",
    desktopDocs: "مستندات و README دسکتاپ",
    mobileDocs: "مستندات و README اندروید",
    desktopReleases: "نسخه‌های ویندوز",
    mobileReleases: "نسخه‌های اندروید",
    orgProfile: "سازمان AmrolDrop در گیت‌هاب",
    versionLabel: "آخرین برچسب‌های منتشرشده",
    versionFallback: "مشاهده گیت‌هاب",
    copyright: "© ۲۰۲۶ پروژه AmrolDrop. ساخته‌شده بر اساس کد منبع واقعی مخازن.",
    noTelemetry: "این وب‌سایت از هیچ کوکی ردیابی یا ابزار آنالیتیکس شخص ثالث استفاده نمی‌کند.",
  },
};
