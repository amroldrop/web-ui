import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const MOCK_SNAPSHOT = {
  generatedAt: "2026-12-04T10:00:00Z",
  desktopRaw: {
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
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/droplink.exe",
      },
      {
        name: "SHA256SUMS.txt",
        size: 271,
        browser_download_url:
          "https://github.com/amroldrop/desktop/releases/download/v0.2.0/SHA256SUMS.txt",
      },
    ],
  },
  mobileRaw: {
    tag_name: "v0.2.0",
    name: "AmrolDrop Mobile v0.2.0",
    html_url: "https://github.com/amroldrop/mobile/releases/tag/v0.2.0",
    published_at: "2026-12-03T11:34:04Z",
    draft: false,
    prerelease: false,
    assets: [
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
        browser_download_url:
          "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-release.apk",
      },
    ],
  },
};

describe("AmrolDrop Website", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.sessionStorage?.clear?.();
    window.localStorage?.clear?.();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("renders real release downloads and supports interactive tabs, simulator, FAQ, and Persian RTL switch", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("releases.json")) {
          return new Response(JSON.stringify(MOCK_SNAPSHOT), { status: 200 });
        }
        if (url.includes("/repos/amroldrop/desktop/releases/latest")) {
          return new Response(JSON.stringify(MOCK_SNAPSHOT.desktopRaw), { status: 200 });
        }
        if (url.includes("/repos/amroldrop/mobile/releases/latest")) {
          return new Response(JSON.stringify(MOCK_SNAPSHOT.mobileRaw), { status: 200 });
        }
        return new Response("not found", { status: 404 });
      })
    );

    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/AmrolDrop_0\.1\.0_x64-setup\.exe/)).toBeInTheDocument();
    });

    // Verify real asset links exist and no debug APK is linked
    const nsisLink = screen.getByRole("link", { name: /NSIS \(\.exe\)/i });
    expect(nsisLink).toHaveAttribute(
      "href",
      "https://github.com/amroldrop/desktop/releases/download/v0.2.0/AmrolDrop_0.1.0_x64-setup.exe"
    );
    const msiLink = screen.getByRole("link", { name: /MSI \(\.msi\)/i });
    expect(msiLink).toHaveAttribute(
      "href",
      "https://github.com/amroldrop/desktop/releases/download/v0.2.0/AmrolDrop_0.1.0_x64_en-US.msi"
    );
    const apkLink = screen.getByRole("link", { name: /APK \(arm64-v8a\)/i });
    expect(apkLink).toHaveAttribute(
      "href",
      "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-arm64-v8a-release.apk"
    );

    // Interactive simulator direction toggle updates both Windows & Android nodes
    expect(screen.getByText(/SAF Receive Tree/i)).toBeInTheDocument();
    const dirBtn = screen.getByRole("button", { name: /Windows → Android/i });
    await user.click(dirBtn);
    expect(screen.getByRole("button", { name: /Android → Windows/i })).toBeInTheDocument();
    expect(screen.getByText(/SAF Picker Upload/i)).toBeInTheDocument();

    // Footer includes real Documentation links
    expect(screen.getByRole("link", { name: /Desktop README & Docs/i })).toHaveAttribute(
      "href",
      "https://github.com/amroldrop/desktop#readme"
    );
    expect(screen.getByRole("link", { name: /Android README & Docs/i })).toHaveAttribute(
      "href",
      "https://github.com/amroldrop/mobile#readme"
    );

    // Security deck tab switch
    const maturityTab = screen.getByRole("tab", { name: /Test & Maturity Status/i });
    await user.click(maturityTab);
    expect(
      screen.getByText(/Clear boundary between verified tests and pending hardware field tests/i)
    ).toBeInTheDocument();

    // FAQ accordion interaction
    const secondFaq = screen.getByRole("button", {
      name: /Do both devices need to be on the same network\?/i,
    });
    expect(secondFaq).toHaveAttribute("aria-expanded", "false");
    await user.click(secondFaq);
    expect(secondFaq).toHaveAttribute("aria-expanded", "true");

    // Bilingual switch to Persian RTL
    const langBtn = screen.getByRole("button", { name: /فارسی/i });
    await user.click(langBtn);
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("fa");
    expect(screen.getByText(/دستگاه‌های شما\. اتصال مستقیم\./i)).toBeInTheDocument();

    // Theme toggle switches dark class on root
    const themeBtn = screen.getByRole("button", { name: /تغییر تم روشن\/تاریک/i });
    await user.click(themeBtn);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("handles missing MSI asset and expands Android ABI list without showing debug APKs", async () => {
    const partialSnapshot = {
      generatedAt: "2026-12-04T10:00:00Z",
      desktopRaw: {
        ...MOCK_SNAPSHOT.desktopRaw,
        assets: [MOCK_SNAPSHOT.desktopRaw.assets[0]], // NSIS only, MSI missing
      },
      mobileRaw: {
        ...MOCK_SNAPSHOT.mobileRaw,
        assets: [
          ...MOCK_SNAPSHOT.mobileRaw.assets,
          {
            name: "app-debug.apk",
            size: 12345678,
            browser_download_url:
              "https://github.com/amroldrop/mobile/releases/download/v0.2.0/app-debug.apk",
          },
        ],
      },
    };

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("releases.json")) {
          return new Response(JSON.stringify(partialSnapshot), { status: 200 });
        }
        return new Response("Rate limited", { status: 403 });
      })
    );

    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Installer asset not found in latest release \(MSI\)/i)).toBeInTheDocument();
    });
    expect(screen.queryByRole("link", { name: /MSI \(\.msi\)/i })).not.toBeInTheDocument();

    const otherAbisBtn = screen.getByRole("button", { name: /Other Android architectures/i });
    await user.click(otherAbisBtn);
    expect(screen.getByText("app-release.apk")).toBeInTheDocument();
    expect(screen.queryByText("app-debug.apk")).not.toBeInTheDocument();
  });

  it("does not display fake download buttons when GitHub API and snapshot are unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("Network Error", { status: 503 }))
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getAllByText(/Release artifact currently unavailable/i)).toHaveLength(2);
    });

    expect(screen.queryByRole("link", { name: /NSIS \(\.exe\)/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /APK \(arm64-v8a\)/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Download for Windows$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Download for Android$/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Windows Releases/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Android Releases/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /All GitHub Releases/i }).length).toBeGreaterThanOrEqual(2);
  });

  it("preserves snapshot fallback when sessionStorage has only partial release data", async () => {
    window.sessionStorage.setItem(
      "amroldrop_github_releases_v1",
      JSON.stringify({
        timestamp: Date.now(),
        cachedAt: "2026-12-04T10:00:00Z",
        desktopRaw: null,
        mobileRaw: MOCK_SNAPSHOT.mobileRaw,
      })
    );

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("releases.json")) {
          return new Response(JSON.stringify(MOCK_SNAPSHOT), { status: 200 });
        }
        return new Response("Rate limited", { status: 403 });
      })
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/AmrolDrop_0\.1\.0_x64-setup\.exe/)).toBeInTheDocument();
    });
    expect(screen.getByText(/app-arm64-v8a-release\.apk/)).toBeInTheDocument();
  });

  it("persists language preference across reloads and syncs URL lang parameter without reloading", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("releases.json")) {
          return new Response(JSON.stringify(MOCK_SNAPSHOT), { status: 200 });
        }
        return new Response("not found", { status: 404 });
      })
    );

    window.history.replaceState(null, "", "?lang=en");
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/AmrolDrop_0\.1\.0_x64-setup\.exe/)).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");

    await user.click(screen.getByRole("button", { name: /فارسی/i }));
    expect(document.documentElement.lang).toBe("fa");
    expect(document.documentElement.dir).toBe("rtl");
    expect(window.localStorage.getItem("amroldrop-lang")).toBe("fa");
    expect(window.location.search).toContain("lang=fa");
    expect(screen.getByText(/احراز هویت Keystore/i)).toBeInTheDocument();

    unmount();
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/دستگاه‌های شما\. اتصال مستقیم\./i)).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe("fa");
    expect(document.documentElement.dir).toBe("rtl");

    window.history.replaceState(null, "", "/");
  });
});
