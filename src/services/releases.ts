import { REPOSITORIES } from "../config/repositories";
import type {
  AndroidReleaseBundle,
  GitHubReleaseAssetRaw,
  GitHubReleaseRaw,
  ReleaseArtifact,
  ReleasesSnapshotPayload,
  WindowsReleaseBundle,
} from "../types/release";

const CACHE_KEY = "amroldrop_github_releases_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

function extractSha256(digest: string | null | undefined): string | null {
  if (!digest) return null;
  const normalized = digest.trim().toLowerCase();
  if (normalized.startsWith("sha256:")) {
    const hex = normalized.slice("sha256:".length);
    return /^[a-f0-9]{64}$/.test(hex) ? hex : null;
  }
  return /^[a-f0-9]{64}$/.test(normalized) ? normalized : null;
}

function isValidDownloadUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "github.com";
  } catch {
    return false;
  }
}

function toArtifact(
  asset: GitHubReleaseAssetRaw,
  architecture: string,
  kind: string
): ReleaseArtifact {
  return {
    name: asset.name,
    size: Number.isFinite(asset.size) ? asset.size : 0,
    downloadUrl: asset.browser_download_url,
    sha256: extractSha256(asset.digest),
    architecture,
    kind,
  };
}

export function selectLatestPublishedRelease(
  releases: GitHubReleaseRaw[]
): GitHubReleaseRaw | null {
  if (!Array.isArray(releases)) return null;
  const nonDraft = releases.filter((r) => !r.draft && r.tag_name);
  if (nonDraft.length === 0) return null;
  const stable = nonDraft.filter((r) => !r.prerelease);
  const candidates = stable.length > 0 ? stable : nonDraft;
  return candidates.sort((a, b) => {
    const timeA = Date.parse(a.published_at || a.created_at || "") || 0;
    const timeB = Date.parse(b.published_at || b.created_at || "") || 0;
    return timeB - timeA;
  })[0];
}

export function parseWindowsRelease(
  raw: GitHubReleaseRaw | null
): WindowsReleaseBundle | null {
  if (!raw || raw.draft || !raw.tag_name) return null;
  const validAssets = (raw.assets || []).filter(
    (a) => a.name && isValidDownloadUrl(a.browser_download_url)
  );

  const nsisRaw =
    validAssets.find((a) => {
      const lower = a.name.toLowerCase();
      return (
        lower.endsWith(".exe") &&
        (lower.includes("setup") || lower.includes("nsis") || lower.includes("installer"))
      );
    }) ?? null;

  const msiRaw =
    validAssets.find((a) => a.name.toLowerCase().endsWith(".msi")) ?? null;

  const portableRaw =
    validAssets.find((a) => {
      const lower = a.name.toLowerCase();
      return (
        lower.endsWith(".exe") &&
        a.name !== nsisRaw?.name &&
        !lower.includes("setup") &&
        !lower.includes("nsis") &&
        !lower.includes("installer") &&
        !lower.includes("debug")
      );
    }) ?? null;

  const checksumsRaw =
    validAssets.find((a) => {
      const lower = a.name.toLowerCase();
      return lower.includes("sha256") && lower.endsWith(".txt");
    }) ?? null;

  const inferWinArch = (name: string): string => {
    const lower = name.toLowerCase();
    if (lower.includes("arm64")) return "Windows 10/11 (ARM64)";
    if (lower.includes("x86") && !lower.includes("x86_64") && !lower.includes("x64")) {
      return "Windows 10/11 (x86)";
    }
    return "Windows 10/11 (x64)";
  };

  return {
    tagName: raw.tag_name,
    releaseName: raw.name?.trim() || raw.tag_name,
    publishedAt: raw.published_at || raw.created_at || null,
    htmlUrl:
      raw.html_url && isValidDownloadUrl(raw.html_url)
        ? raw.html_url
        : REPOSITORIES.desktop.releasesUrl,
    prerelease: Boolean(raw.prerelease),
    nsisInstaller: nsisRaw ? toArtifact(nsisRaw, inferWinArch(nsisRaw.name), "NSIS") : null,
    msiInstaller: msiRaw ? toArtifact(msiRaw, inferWinArch(msiRaw.name), "MSI") : null,
    portableExecutable: portableRaw
      ? toArtifact(portableRaw, inferWinArch(portableRaw.name), "Portable")
      : null,
    checksumsFile: checksumsRaw
      ? toArtifact(checksumsRaw, "SHA-256", "Checksums")
      : null,
  };
}

export function isDebugApkAsset(filename: string): boolean {
  const lower = filename.toLowerCase();
  return (
    lower.includes("debug") ||
    lower.includes("unsigned") ||
    !lower.endsWith(".apk")
  );
}

function classifyApkVariant(filename: string): {
  architecture: string;
  kind: string;
  priority: number;
} {
  const lower = filename.toLowerCase();
  if (lower.includes("arm64-v8a") || lower.includes("arm64")) {
    return { architecture: "arm64-v8a (64-bit ARM)", kind: "arm64-v8a", priority: 0 };
  }
  if (lower.includes("armeabi-v7a") || lower.includes("armeabi")) {
    return { architecture: "armeabi-v7a (32-bit ARM)", kind: "armeabi-v7a", priority: 2 };
  }
  if (lower.includes("x86_64") || lower.includes("x64")) {
    return { architecture: "x86_64", kind: "x86_64", priority: 3 };
  }
  return { architecture: "Universal (arm64 + armv7 + x86_64)", kind: "universal", priority: 1 };
}

export function parseAndroidRelease(
  raw: GitHubReleaseRaw | null
): AndroidReleaseBundle | null {
  if (!raw || raw.draft || !raw.tag_name) return null;
  const validAssets = (raw.assets || []).filter(
    (a) => a.name && isValidDownloadUrl(a.browser_download_url)
  );

  const apkArtifacts = validAssets
    .filter((a) => a.name.toLowerCase().endsWith(".apk") && !isDebugApkAsset(a.name))
    .map((asset) => {
      const info = classifyApkVariant(asset.name);
      return {
        artifact: toArtifact(asset, info.architecture, info.kind),
        priority: info.priority,
      };
    })
    .sort((a, b) => a.priority - b.priority)
    .map((item) => item.artifact);

  const recommendedApk =
    apkArtifacts.find((a) => a.kind === "arm64-v8a") ??
    apkArtifacts.find((a) => a.kind === "universal") ??
    apkArtifacts[0] ??
    null;

  const checksumsRaw =
    validAssets.find((a) => {
      const lower = a.name.toLowerCase();
      return lower.includes("sha256") && lower.endsWith(".txt");
    }) ?? null;

  return {
    tagName: raw.tag_name,
    releaseName: raw.name?.trim() || raw.tag_name,
    publishedAt: raw.published_at || raw.created_at || null,
    htmlUrl:
      raw.html_url && isValidDownloadUrl(raw.html_url)
        ? raw.html_url
        : REPOSITORIES.mobile.releasesUrl,
    prerelease: Boolean(raw.prerelease),
    recommendedApk,
    apkVariants: apkArtifacts,
    checksumsFile: checksumsRaw
      ? toArtifact(checksumsRaw, "SHA-256", "Checksums")
      : null,
  };
}

async function fetchRepoLatestRelease(
  latestUrl: string,
  listUrl: string,
  signal?: AbortSignal
): Promise<GitHubReleaseRaw> {
  const headers = { Accept: "application/vnd.github+json" };
  const latestResp = await fetch(latestUrl, { headers, signal });
  if (latestResp.ok) {
    return (await latestResp.json()) as GitHubReleaseRaw;
  }

  if (latestResp.status === 404) {
    const listResp = await fetch(listUrl, { headers, signal });
    if (listResp.ok) {
      const releases = (await listResp.json()) as GitHubReleaseRaw[];
      const picked = selectLatestPublishedRelease(releases);
      if (picked) return picked;
    }
    throw new Error("No published release found");
  }

  if (latestResp.status === 403 || latestResp.status === 429) {
    throw new Error("GitHub API rate limit reached");
  }

  throw new Error(`GitHub API returned HTTP ${latestResp.status}`);
}

export async function loadBuildSnapshot(
  signal?: AbortSignal
): Promise<ReleasesSnapshotPayload | null> {
  try {
    const baseUrl = import.meta.env.BASE_URL || "/";
    const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
    const resp = await fetch(`${normalizedBase}data/releases.json`, { signal });
    if (!resp.ok) return null;
    return (await resp.json()) as ReleasesSnapshotPayload;
  } catch {
    return null;
  }
}

export function readSessionCachedReleases(): {
  desktopRaw: GitHubReleaseRaw | null;
  mobileRaw: GitHubReleaseRaw | null;
  cachedAt: string;
} | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      timestamp: number;
      desktopRaw: GitHubReleaseRaw | null;
      mobileRaw: GitHubReleaseRaw | null;
      cachedAt: string;
    };
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSessionCachedReleases(
  desktopRaw: GitHubReleaseRaw | null,
  mobileRaw: GitHubReleaseRaw | null
): void {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        cachedAt: new Date().toISOString(),
        desktopRaw,
        mobileRaw,
      })
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export async function fetchLiveReleases(signal?: AbortSignal): Promise<{
  desktopRaw: GitHubReleaseRaw | null;
  mobileRaw: GitHubReleaseRaw | null;
  desktopError: string | null;
  mobileError: string | null;
}> {
  const [desktopRes, mobileRes] = await Promise.allSettled([
    fetchRepoLatestRelease(
      REPOSITORIES.desktop.apiLatestUrl,
      REPOSITORIES.desktop.apiListUrl,
      signal
    ),
    fetchRepoLatestRelease(
      REPOSITORIES.mobile.apiLatestUrl,
      REPOSITORIES.mobile.apiListUrl,
      signal
    ),
  ]);

  const desktopRaw = desktopRes.status === "fulfilled" ? desktopRes.value : null;
  const mobileRaw = mobileRes.status === "fulfilled" ? mobileRes.value : null;

  const desktopError =
    desktopRes.status === "rejected"
      ? desktopRes.reason instanceof Error
        ? desktopRes.reason.message
        : "Failed to query Windows release"
      : null;

  const mobileError =
    mobileRes.status === "rejected"
      ? mobileRes.reason instanceof Error
        ? mobileRes.reason.message
        : "Failed to query Android release"
      : null;

  if (desktopRaw || mobileRaw) {
    writeSessionCachedReleases(desktopRaw, mobileRaw);
  }

  return { desktopRaw, mobileRaw, desktopError, mobileError };
}
