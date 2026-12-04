import registry from "@/content/video-metadata.json";

type VideoMetadata = {
  sourceUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  verifiedAt: string;
  uploadDate?: string;
  contentUrl?: string;
};

export const MCP_SETUP_VIDEO_URL = "https://www.youtube.com/watch?v=NLVotJ3-Mng";
export const VIDEO_METADATA_UPDATED_AT = "2026-12-04";

function isHttps(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}

/** Preserve the source timestamp. Never turn a calendar date or article update into a video time. */
export function isVideoUploadDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return false;
  const [hour, minute, second] = value.slice(11, 19).split(":").map(Number);
  if (hour > 23 || minute > 59 || second > 59) return false;
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return month >= 1 && month <= 12 && day >= 1 && day <= new Date(Date.UTC(year, month, 0)).getUTCDate() && Number.isFinite(Date.parse(value));
}

/** A verified poster is enough for a video sitemap. Publication time is optional there. */
export function videoMetadataFor(sourceUrl: string): VideoMetadata | undefined {
  const entry = (registry as Record<string, VideoMetadata>)[sourceUrl];
  if (!entry || entry.sourceUrl !== sourceUrl || !isHttps(sourceUrl) || !isHttps(entry.embedUrl)) return undefined;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.verifiedAt)) return undefined;
  if (entry.uploadDate !== undefined && (!isVideoUploadDate(entry.uploadDate) || Date.parse(entry.uploadDate) > Date.parse(`${entry.verifiedAt}T23:59:59Z`))) return undefined;
  const thumbnail = entry.thumbnailUrl;
  if (typeof thumbnail !== "string" || thumbnail.includes("og-image") || (!isHttps(thumbnail) && !/^\/images\/video-thumbnails\/[\w-]+\.(?:jpg|png|webp)$/.test(thumbnail))) return undefined;
  return entry;
}

/** Google requires a full publication datetime for VideoObject, unlike the video sitemap. */
export function videoJsonLd(sourceUrl: string, details: { name: string; description: string }) {
  const video = videoMetadataFor(sourceUrl);
  if (!video || !isVideoUploadDate(video.uploadDate)) return undefined;
  if (Date.parse(video.uploadDate) > Date.parse(`${video.verifiedAt}T23:59:59Z`)) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: details.name,
    description: details.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    embedUrl: video.embedUrl,
    url: video.sourceUrl,
    ...(isHttps(video.contentUrl) && /\.(?:mp4|webm|mov)(?:\?|$)/i.test(video.contentUrl) ? { contentUrl: video.contentUrl } : {}),
  };
}
