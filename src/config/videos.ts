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
  tr: { youtubeId: 'I-4bkbGx4D4', localSrc: null, produced: true },
  de: { youtubeId: '_zoHVg0kiEQ', localSrc: null, produced: true },
  en: { youtubeId: 'F37Sb_LTzEE', localSrc: null, produced: true },
  fr: { youtubeId: 'fERU-OiWMv4', localSrc: null, produced: true },
  it: { youtubeId: 'BFpDhTS3FiA', localSrc: null, produced: true },
  es: { youtubeId: '_etqQr2LF74', localSrc: null, produced: true },
  pt: { youtubeId: 'NxN_nF-Urgo', localSrc: null, produced: true },
};
