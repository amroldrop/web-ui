import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchLiveReleases,
  isDebugApkAsset,
  parseAndroidRelease,
  parseWindowsRelease,
  selectLatestPublishedRelease,
} from "../services/releases";
import type { GitHubReleaseRaw } from "../types/release";

function makeWindowsRelease(): GitHubReleaseRaw {
  return {
    tag_name: "v0.2.0",
    name: "AmrolDrop Desktop v0.2.0",
    html_url: "https://github.com/amroldrop/desktop/releases/tag/v0.2.0",
    published_at: "2026-12-03T11:41:50Z",
    draft: false,
    prerelease: false,
    assets: [
      {
        name: "AmrolDrop_0.1.0_x64-setup.exe",
        size: 3794525,
        digest: "sha256:266005e1a413595a0c18b4644c45b550c927625797445263d1be39693bd01df6",
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/AmrolDrop_0.1.0_x64-setup.exe",
      },
      {
        name: "AmrolDrop_0.1.0_x64_en-US.msi",
        size: 6373376,
        digest: "sha256:fd7b5827471de3497dd988f4b5f375689fb1210a3b7ff8115aaadbf9231263cf",
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/AmrolDrop_0.1.0_x64_en-US.msi",
      },
      {
        name: "droplink.exe",
        size: 15559168,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/droplink.exe",
      },
      {
        name: "SHA256SUMS.txt",
        size: 271,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/SHA256SUMS.txt",
      },
    ],
  };
}

function makeAndroidRelease(): GitHubReleaseRaw {
  return {
    tag_name: "v0.2.0",
    name: "AmrolDrop Mobile v0.2.0",
    html_url: "https://github.com/amroldrop/mobile/releases/tag/v0.2.0",
    published_at: "2026-12-03T11:34:04Z",
    draft: false,
    prerelease: false,
    assets: [
      {
        name: "app-debug.apk",
        size: 99999999,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-debug.apk",
      },
      {
        name: "app-arm64-v8a-debug.apk",
        size: 88888888,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-arm64-v8a-debug.apk",
      },
      {
        name: "app-armeabi-v7a-release.apk",
        size: 19935795,
        digest: "sha256:2e5aa77d05fc90bf0b34636aecc3d1d2f963431475fd97e9d2d4fc1b756a080c",
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-armeabi-v7a-release.apk",
      },
      {
        name: "app-arm64-v8a-release.apk",
        size: 24426437,
        digest: "sha256:fd77dbe892819dcf5b9e7ac345243c909b23d597b2a2f6a8f8222e3c7f17741a",
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-arm64-v8a-release.apk",
      },
      {
        name: "app-release.apk",
        size: 65862686,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-release.apk",
      },
      {
        name: "app-x86_64-release.apk",
        size: 26900416,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-x86_64-release.apk",
      },
      {
        name: "SHA256SUMS.txt",
        size: 357,
        digest: null,
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/SHA256SUMS.txt",
      },
    ],
  };
}

describe("GitHub Releases parsing and filtering", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it("matches Windows NSIS, MSI, portable exe, and SHA256SUMS.txt", () => {
    const parsed = parseWindowsRelease(makeWindowsRelease());
    expect(parsed).not.toBeNull();
    expect(parsed!.tagName).toBe("v0.2.0");
    expect(parsed!.nsisInstaller?.name).toBe("AmrolDrop_0.1.0_x64-setup.exe");
    expect(parsed!.nsisInstaller?.sha256).toBe(
      "266005e1a413595a0c18b4644c45b550c927625797445263d1be39693bd01df6"
    );
    expect(parsed!.msiInstaller?.name).toBe("AmrolDrop_0.1.0_x64_en-US.msi");
    expect(parsed!.portableExecutable?.name).toBe("droplink.exe");
    expect(parsed!.checksumsFile?.name).toBe("SHA256SUMS.txt");
  });

  it("excludes debug and unsigned APKs and selects arm64-v8a as recommended", () => {
    expect(isDebugApkAsset("app-debug.apk")).toBe(true);
    expect(isDebugApkAsset("app-arm64-v8a-Debug.apk")).toBe(true);
    expect(isDebugApkAsset("app-release-unsigned.apk")).toBe(true);
    expect(isDebugApkAsset("app-arm64-v8a-release.apk")).toBe(false);

    const parsed = parseAndroidRelease(makeAndroidRelease());
    expect(parsed).not.toBeNull();
    expect(parsed!.recommendedApk?.name).toBe("app-arm64-v8a-release.apk");
    expect(parsed!.apkVariants.map((a) => a.name)).toEqual([
      "app-arm64-v8a-release.apk",
      "app-release.apk",
      "app-armeabi-v7a-release.apk",
      "app-x86_64-release.apk",
    ]);
    expect(parsed!.apkVariants.some((a) => a.name.includes("debug"))).toBe(false);
  });

  it("rejects non-GitHub download URLs and draft releases", () => {
    const evil: GitHubReleaseRaw = {
      tag_name: "v9.9.9",
      name: "Evil",
      html_url: "https://github.com/amroldrop/desktop/releases",
      published_at: "2026-12-03T00:00:00Z",
      draft: false,
      prerelease: false,
      assets: [
        {
          name: "AmrolDrop-setup.exe",
          size: 1024,
          browser_download_url: "https://evil.example.com/AmrolDrop-setup.exe",
        },
      ],
    };
    const parsed = parseWindowsRelease(evil);
    expect(parsed!.nsisInstaller).toBeNull();

    const evilHtmlUrl: GitHubReleaseRaw = {
      ...makeWindowsRelease(),
      html_url: "javascript:alert(1)",
    };
    expect(parseWindowsRelease(evilHtmlUrl)!.htmlUrl).toBe(
      "https://github.com/amroldrop/desktop/releases"
    );
    expect(selectLatestPublishedRelease(null as unknown as GitHubReleaseRaw[])).toBeNull();

    const draft: GitHubReleaseRaw = { ...makeWindowsRelease(), draft: true };
    expect(parseWindowsRelease(draft)).toBeNull();
  });

  it("selects newest stable non-draft release from a list", () => {
    const releases: GitHubReleaseRaw[] = [
      { ...makeWindowsRelease(), tag_name: "v0.3.0-rc1", prerelease: true, published_at: "2026-12-05T00:00:00Z" },
      { ...makeWindowsRelease(), tag_name: "v0.2.0", prerelease: false, published_at: "2026-12-03T00:00:00Z" },
      { ...makeWindowsRelease(), tag_name: "v0.1.0", prerelease: false, published_at: "2026-11-01T00:00:00Z" },
      { ...makeWindowsRelease(), tag_name: "v0.4.0-draft", draft: true, published_at: "2026-12-06T00:00:00Z" },
    ];
    expect(selectLatestPublishedRelease(releases)?.tag_name).toBe("v0.2.0");
  });

  it("handles partial and complete GitHub API failures gracefully", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify(makeWindowsRelease()), { status: 200 })
      )
      .mockResolvedValueOnce(new Response("rate limited", { status: 403 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchLiveReleases();
    expect(result.desktopRaw?.tag_name).toBe("v0.2.0");
    expect(result.desktopError).toBeNull();
    expect(result.mobileRaw).toBeNull();
    expect(result.mobileError).toContain("rate limit");
  });
});
