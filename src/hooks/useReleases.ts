import { useCallback, useEffect, useState } from "react";
import {
  fetchLiveReleases,
  loadBuildSnapshot,
  parseAndroidRelease,
  parseWindowsRelease,
  readSessionCachedReleases,
} from "../services/releases";
import type { ReleasesState } from "../types/release";

export function useReleases(): ReleasesState & { refresh: () => Promise<void> } {
  const [state, setState] = useState<ReleasesState>({
    status: "loading",
    desktop: null,
    mobile: null,
    desktopError: null,
    mobileError: null,
    lastSyncedAt: null,
  });

  const syncLive = useCallback(async (signal?: AbortSignal) => {
    const live = await fetchLiveReleases(signal);
    if (signal?.aborted) return;

    setState((prev) => {
      const desktop = live.desktopRaw ? parseWindowsRelease(live.desktopRaw) : prev.desktop;
      const mobile = live.mobileRaw ? parseAndroidRelease(live.mobileRaw) : prev.mobile;
      const hasAnyLive = Boolean(live.desktopRaw || live.mobileRaw);

      return {
        status: hasAnyLive
          ? "live"
          : desktop || mobile
            ? prev.status === "loading"
              ? "snapshot"
              : prev.status
            : "error",
        desktop,
        mobile,
        desktopError: live.desktopRaw ? null : live.desktopError,
        mobileError: live.mobileRaw ? null : live.mobileError,
        lastSyncedAt: hasAnyLive ? new Date().toISOString() : prev.lastSyncedAt,
      };
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function init() {
      const cached = readSessionCachedReleases();
      if (cached && cached.desktopRaw && cached.mobileRaw) {
        setState({
          status: "live",
          desktop: parseWindowsRelease(cached.desktopRaw),
          mobile: parseAndroidRelease(cached.mobileRaw),
          desktopError: null,
          mobileError: null,
          lastSyncedAt: cached.cachedAt,
        });
        return;
      }

      const snapshot = await loadBuildSnapshot(controller.signal);
      if (controller.signal.aborted) return;

      const initialDesktopRaw = cached?.desktopRaw ?? snapshot?.desktopRaw ?? null;
      const initialMobileRaw = cached?.mobileRaw ?? snapshot?.mobileRaw ?? null;

      if (initialDesktopRaw || initialMobileRaw) {
        setState({
          status: cached ? "live" : "snapshot",
          desktop: parseWindowsRelease(initialDesktopRaw),
          mobile: parseAndroidRelease(initialMobileRaw),
          desktopError: null,
          mobileError: null,
          lastSyncedAt: cached?.cachedAt ?? snapshot?.generatedAt ?? null,
        });
      }

      await syncLive(controller.signal);
    }

    init().catch(() => {
      if (!controller.signal.aborted) {
        setState((prev) => ({
          ...prev,
          status: prev.desktop || prev.mobile ? "snapshot" : "error",
        }));
      }
    });

    return () => controller.abort();
  }, [syncLive]);

  const refresh = useCallback(async () => {
    setState((prev) => ({ ...prev, status: "loading" }));
    try {
      await syncLive();
    } catch {
      setState((prev) => ({
        ...prev,
        status: prev.desktop || prev.mobile ? "snapshot" : "error",
      }));
    }
  }, [syncLive]);

  return { ...state, refresh };
}
