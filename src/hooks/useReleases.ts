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
      if (cached) {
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

      if (snapshot && (snapshot.desktopRaw || snapshot.mobileRaw)) {
        setState({
          status: "snapshot",
          desktop: parseWindowsRelease(snapshot.desktopRaw),
          mobile: parseAndroidRelease(snapshot.mobileRaw),
          desktopError: null,
          mobileError: null,
          lastSyncedAt: snapshot.generatedAt,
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
    await syncLive();
  }, [syncLive]);

  return { ...state, refresh };
}
