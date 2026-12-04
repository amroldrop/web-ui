import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, "../public/data/releases.json");

const REPOS = {
  desktop: "amroldrop/desktop",
  mobile: "amroldrop/mobile",
};

function selectLatestPublished(releases) {
  if (!Array.isArray(releases)) return null;
  const nonDraft = releases.filter((r) => !r.draft && r.tag_name);
  if (nonDraft.length === 0) return null;
  const stable = nonDraft.filter((r) => !r.prerelease);
  const candidates = stable.length > 0 ? stable : nonDraft;
  return candidates.sort((a, b) => {
    const tA = Date.parse(a.published_at || a.created_at || "") || 0;
    const tB = Date.parse(b.published_at || b.created_at || "") || 0;
    return tB - tA;
  })[0];
}

function sanitizeRelease(raw) {
  if (!raw) return null;
  return {
    tag_name: raw.tag_name,
    name: raw.name ?? raw.tag_name,
    html_url: raw.html_url,
    published_at: raw.published_at ?? null,
    created_at: raw.created_at ?? null,
    draft: Boolean(raw.draft),
    prerelease: Boolean(raw.prerelease),
    assets: (raw.assets ?? []).map((a) => ({
      name: a.name,
      size: a.size,
      browser_download_url: a.browser_download_url,
      digest: a.digest ?? null,
    })),
  };
}

async function fetchLatestForRepo(slug) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "amroldrop-website-build",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const latestRes = await fetch(`https://api.github.com/repos/${slug}/releases/latest`, {
    headers,
  });
  if (latestRes.ok) {
    return sanitizeRelease(await latestRes.json());
  }
  if (latestRes.status === 404) {
    const listRes = await fetch(
      `https://api.github.com/repos/${slug}/releases?per_page=5`,
      { headers }
    );
    if (listRes.ok) {
      const items = await listRes.json();
      return sanitizeRelease(selectLatestPublished(items));
    }
  }
  throw new Error(`GitHub API HTTP ${latestRes.status} for ${slug}`);
}

async function main() {
  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });

  let existing = null;
  try {
    const raw = await fs.readFile(OUTPUT_PATH, "utf8");
    existing = JSON.parse(raw);
  } catch {
    // No prior snapshot
  }

  const [desktopResult, mobileResult] = await Promise.allSettled([
    fetchLatestForRepo(REPOS.desktop),
    fetchLatestForRepo(REPOS.mobile),
  ]);

  const desktopRaw =
    desktopResult.status === "fulfilled"
      ? desktopResult.value
      : existing?.desktopRaw ?? null;
  const mobileRaw =
    mobileResult.status === "fulfilled"
      ? mobileResult.value
      : existing?.mobileRaw ?? null;

  if (desktopResult.status === "rejected") {
    console.warn(`[fetch-releases] desktop warning: ${desktopResult.reason}`);
  } else {
    console.log(`[fetch-releases] desktop resolved: ${desktopRaw?.tag_name ?? "none"}`);
  }

  if (mobileResult.status === "rejected") {
    console.warn(`[fetch-releases] mobile warning: ${mobileResult.reason}`);
  } else {
    console.log(`[fetch-releases] mobile resolved: ${mobileRaw?.tag_name ?? "none"}`);
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    desktopRaw,
    mobileRaw,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2), "utf8");
}

main().catch((err) => {
  console.error("[fetch-releases] unexpected error:", err);
  process.exitCode = 0;
});
