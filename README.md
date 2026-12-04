# AmrolDrop Website (`amroldrop/web-ui`)

Official product website for **AmrolDrop (formerly DropLink)** — an offline, local-network, bidirectional wireless file transfer application between Windows 10/11 and Android.

## Key Capabilities

- **Live GitHub Releases Integration**: Fetches the latest published releases from [`amroldrop/desktop`](https://github.com/amroldrop/desktop/releases) and [`amroldrop/mobile`](https://github.com/amroldrop/mobile/releases) both at build time (`scripts/fetch-releases.mjs` -> `public/data/releases.json`) and dynamically in the browser with `sessionStorage` caching and graceful fallback.
- **Strict Asset Filtering**: Automatically matches Windows NSIS (`.exe`), MSI (`.msi`), portable `.exe`, and Android ABI APKs (`arm64-v8a`, `armeabi-v7a`, `x86_64`, Universal) while strictly excluding debug APKs and never displaying fabricated download buttons when an artifact is unavailable.
- **Bilingual (English + Persian RTL)**: Instant language toggle (`EN / فارسی`) with full RTL layout (`dir="rtl"`), `Vazirmatn` typography, and localized dates/sizes.
- **Interactive Bridge Preview**: Demonstrates the 4-stage local pairing and `256 KiB` streaming flow between Windows and Android.

## Local Development & Production Build

```powershell
# Install dependencies
npm install

# Fetch latest GitHub Releases snapshot and start local dev server
npm run dev

# Run unit & component tests
npm test

# Typecheck, fetch latest releases snapshot, and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

To build without querying the GitHub API (for offline builds using an existing or empty snapshot):

```powershell
npm run build:no-fetch
```
