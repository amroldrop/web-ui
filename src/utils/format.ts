export function formatBytes(bytes: number, lang: "en" | "fa" = "en"): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return lang === "fa" ? "نامشخص" : "Size unknown";
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  const formatted = idx === 0 ? `${Math.round(value)}` : value.toFixed(value >= 100 ? 0 : 2);
  return `${formatted} ${units[idx]}`;
}

export function formatReleaseDate(isoDate: string | null, lang: "en" | "fa"): string {
  if (!isoDate) return lang === "fa" ? "تاریخ نامشخص" : "Date unavailable";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return lang === "fa" ? "تاریخ نامشخص" : "Date unavailable";
  }
  return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export function shortenDigest(digest: string): string {
  if (digest.length <= 16) return digest;
  return `${digest.slice(0, 8)}…${digest.slice(-8)}`;
}
