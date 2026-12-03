import { SITE_CONFIG } from '../config/site';

export interface ReleaseInfo {
  version: string;
  windowsUrl: string;
  releasePageUrl: string;
  pubDate: string | null;
}

interface TauriLatestJson {
  version?: string;
  pub_date?: string;
  platforms?: Record<
    string,
    {
      url?: string;
    }
  >;
}

/**
 * Fetches the latest release metadata at build time from GitHub Releases (Tauri latest.json),
 * with a deterministic fallback so static builds remain resilient offline or under rate limits.
 */
export async function getLatestRelease(): Promise<ReleaseInfo> {
  const fallback: ReleaseInfo = {
    version: SITE_CONFIG.versionFallback,
    windowsUrl: SITE_CONFIG.githubReleasesLatestPage,
    releasePageUrl: SITE_CONFIG.githubReleasesLatestPage,
    pubDate: null,
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const response = await fetch(SITE_CONFIG.githubReleasesManifestUrl, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timeoutId);

    if (!response.ok) return fallback;

    const data = (await response.json()) as TauriLatestJson;
    const cleanVersion = data.version ? data.version.replace(/^v/i, '') : fallback.version;
    const winPlatform =
      data.platforms?.['windows-x86_64-nsis']?.url ||
      data.platforms?.['windows-x86_64']?.url ||
      fallback.windowsUrl;

    return {
      version: cleanVersion,
      windowsUrl: winPlatform,
      releasePageUrl: SITE_CONFIG.githubReleasesLatestPage,
      pubDate: data.pub_date ?? null,
    };
  } catch {
    return fallback;
  }
}
