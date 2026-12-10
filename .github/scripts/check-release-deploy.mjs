/**
 * Checks whether the live esmeda.ch site matches the latest Windows release
 * in mesutkarabulut/esmeda-releases (latest.json) and triggers a Cloudflare
 * Workers Builds Deploy Hook when a newer installer URL is detected.
 */

const MANIFEST_URL =
  'https://github.com/mesutkarabulut/esmeda-releases/releases/latest/download/latest.json';
const LIVE_CHECK_URL = 'https://esmeda.ch/en/';

const hookUrl = process.env.CLOUDFLARE_DEPLOY_HOOK_URL?.trim() || '';
const force = process.env.FORCE_DEPLOY === 'true';
const dryRun = process.env.DRY_RUN === 'true';
const expectedVersionRaw = process.env.EXPECTED_VERSION?.trim() || '';
const expectedVersion = expectedVersionRaw.replace(/^v/i, '');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchManifest() {
  const response = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, {
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      'Cache-Control': 'no-cache',
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch latest.json: HTTP ${response.status}`);
  }
  const data = await response.json();
  const version = String(data.version || '').replace(/^v/i, '');
  const windowsUrl =
    data.platforms?.['windows-x86_64-nsis']?.url ||
    data.platforms?.['windows-x86_64']?.url ||
    '';
  if (!version || !windowsUrl) {
    throw new Error('latest.json is missing version or Windows installer URL.');
  }
  return { version, windowsUrl };
}

async function waitForExpectedManifest() {
  if (!expectedVersion) {
    return fetchManifest();
  }
  // Releases may publish tag metadata seconds before latest.json is uploaded.
  const maxAttempts = 12;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const manifest = await fetchManifest();
    if (manifest.version === expectedVersion) {
      return manifest;
    }
    console.log(
      `[wait ${attempt}/${maxAttempts}] latest.json is ${manifest.version}, waiting for ${expectedVersion}...`,
    );
    await sleep(5000);
  }
  return fetchManifest();
}

async function fetchLiveHtml() {
  const response = await fetch(`${LIVE_CHECK_URL}?t=${Date.now()}`, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache',
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${LIVE_CHECK_URL}: HTTP ${response.status}`);
  }
  return response.text();
}

async function triggerDeployHook(url) {
  if (!url.startsWith('https://api.cloudflare.com/')) {
    throw new Error('CLOUDFLARE_DEPLOY_HOOK_URL must be a valid Cloudflare API URL.');
  }
  const response = await fetch(url, { method: 'POST' });
  const bodyText = await response.text();
  if (!response.ok) {
    throw new Error(`Deploy hook failed with HTTP ${response.status}: ${bodyText}`);
  }
  console.log('Cloudflare Deploy Hook triggered successfully:', bodyText);
}

async function main() {
  const { version, windowsUrl } = await waitForExpectedManifest();
  console.log(`Latest GitHub release: v${version}`);
  console.log(`Latest Windows URL:    ${windowsUrl}`);

  const liveHtml = await fetchLiveHtml();
  const hasLatestUrl = liveHtml.includes(windowsUrl);
  const hasLatestSchemaVersion = liveHtml.includes(`"softwareVersion":"${version}"`);
  console.log(`Live site has URL:     ${hasLatestUrl}`);
  console.log(`Live site has schema:  ${hasLatestSchemaVersion}`);

  if (!force && hasLatestUrl && hasLatestSchemaVersion) {
    console.log('Live site already serves the latest release. No rebuild needed.');
    return;
  }

  if (dryRun) {
    console.log('DRY_RUN=true -> would trigger Cloudflare Deploy Hook now.');
    return;
  }

  if (!hookUrl) {
    throw new Error(
      'Missing CLOUDFLARE_DEPLOY_HOOK_URL repository secret in GitHub Settings -> Secrets and variables -> Actions.',
    );
  }

  await triggerDeployHook(hookUrl);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
