export interface PromoVideoEntry {
  /** YouTube video ID when published (e.g. 'dQw4w9WgXcQ'), or null */
  youtubeId: string | null;
  /** Temporary local video URL for development/preview before YouTube upload */
  localSrc: string | null;
  /** Whether the video file for this language has been produced */
  produced: boolean;
}

/**
 * Per-language promotional video registry.
 * Priority: youtubeId -> localSrc -> "Coming soon" teaser.
 */
export const PROMO_VIDEOS: Record<string, PromoVideoEntry> = {
  tr: { youtubeId: null, localSrc: '/videos/Reklam_1_TR.mp4', produced: true },
  de: { youtubeId: null, localSrc: null, produced: false },
  en: { youtubeId: null, localSrc: null, produced: false },
  fr: { youtubeId: null, localSrc: null, produced: false },
  it: { youtubeId: null, localSrc: null, produced: false },
  es: { youtubeId: null, localSrc: null, produced: false },
  pt: { youtubeId: null, localSrc: null, produced: false },
};
