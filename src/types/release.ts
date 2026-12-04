export interface GitHubReleaseAssetRaw {
  id?: number;
  name: string;
  size: number;
  browser_download_url: string;
  content_type?: string;
  digest?: string | null;
  download_count?: number;
}

export interface GitHubReleaseRaw {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  created_at?: string | null;
  draft: boolean;
  prerelease: boolean;
  body?: string | null;
  assets: GitHubReleaseAssetRaw[];
}

export interface ReleaseArtifact {
  name: string;
  size: number;
  downloadUrl: string;
  sha256: string | null;
  architecture: string;
  kind: string;
}

export interface WindowsReleaseBundle {
  tagName: string;
  releaseName: string;
  publishedAt: string | null;
  htmlUrl: string;
  prerelease: boolean;
  nsisInstaller: ReleaseArtifact | null;
  msiInstaller: ReleaseArtifact | null;
  portableExecutable: ReleaseArtifact | null;
  checksumsFile: ReleaseArtifact | null;
}

export interface AndroidReleaseBundle {
  tagName: string;
  releaseName: string;
  publishedAt: string | null;
  htmlUrl: string;
  prerelease: boolean;
  recommendedApk: ReleaseArtifact | null;
  apkVariants: ReleaseArtifact[];
  checksumsFile: ReleaseArtifact | null;
}

export interface ReleasesSnapshotPayload {
  generatedAt: string;
  desktopRaw: GitHubReleaseRaw | null;
  mobileRaw: GitHubReleaseRaw | null;
}

export type ReleaseSourceState = "loading" | "live" | "snapshot" | "error";

export interface ReleasesState {
  status: ReleaseSourceState;
  desktop: WindowsReleaseBundle | null;
  mobile: AndroidReleaseBundle | null;
  desktopError: string | null;
  mobileError: string | null;
  lastSyncedAt: string | null;
}
