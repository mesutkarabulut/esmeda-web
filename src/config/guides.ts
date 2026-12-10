import type { ImageMetadata } from 'astro';
import documentsAiImg from '../assets/esmeda/02b_Documents_AI.png';
import lettersImg from '../assets/esmeda/03_Letters.png';
import invoicesImg from '../assets/esmeda/04_Invoices.png';
import financeImg from '../assets/esmeda/05_Finance.png';
import healthImg from '../assets/esmeda/06_Health.png';
import taxImg from '../assets/esmeda/07b_Tax_Saeule3a.png';
import aiImg from '../assets/esmeda/09_AI_Assistant.png';
import backupImg from '../assets/esmeda/10b_Settings_Backup.png';

export const GUIDE_SLUGS = [
  'swiss-letters-din-5008',
  'swiss-qr-bill-camt053',
  'kvg-franchise-pillar-3a',
  'local-sqlite-ollama-privacy',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export interface GuideMediaPair {
  primary: ImageMetadata;
  secondary: ImageMetadata;
}

export const GUIDE_MEDIA: Record<GuideSlug, GuideMediaPair> = {
  'swiss-letters-din-5008': { primary: documentsAiImg, secondary: lettersImg },
  'swiss-qr-bill-camt053': { primary: invoicesImg, secondary: financeImg },
  'kvg-franchise-pillar-3a': { primary: healthImg, secondary: taxImg },
  'local-sqlite-ollama-privacy': { primary: aiImg, secondary: backupImg },
};

export function isGuideSlug(slug: string): slug is GuideSlug {
  return (GUIDE_SLUGS as readonly string[]).includes(slug);
}
