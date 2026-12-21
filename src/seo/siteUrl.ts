/**
 * Single source of truth for the canonical production origin used by
 * sitemap generation, robots.txt, build-time index.html, and client-side
 * canonical tags.
 */
export const DEFAULT_PRODUCTION_ORIGIN =
  'https://ais-pre-kjibcy4nn6pjlqjxv335vy-310044939939.asia-southeast1.run.app';

export const INDEXABLE_ROBOTS_CONTENT =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const NOINDEX_ROBOTS_CONTENT = 'noindex, follow';

interface OriginEnv {
  SITE_URL?: string;
  VITE_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
}

declare const __SITE_ORIGIN__: string | undefined;

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Resolves the canonical production origin at build time (Vite / sitemap script).
 * Rejects localhost and falls back to DEFAULT_PRODUCTION_ORIGIN when unset.
 */
export function resolveSiteOrigin(env: OriginEnv = {}): string {
  const candidates = [
    env.SITE_URL,
    env.VITE_SITE_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    DEFAULT_PRODUCTION_ORIGIN,
  ];

  for (const candidate of candidates) {
    const origin = normalizeOrigin(candidate);
    if (origin) return origin;
  }

  return DEFAULT_PRODUCTION_ORIGIN;
}

/**
 * Returns the canonical production origin in the browser so canonical URLs
 * always match sitemap.xml—even when viewed on localhost or preview URLs.
 */
export function getCanonicalOrigin(): string {
  const viteOverride = normalizeOrigin(
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : undefined
  );
  if (viteOverride) return viteOverride;

  const definedOrigin = normalizeOrigin(
    typeof __SITE_ORIGIN__ !== 'undefined' ? __SITE_ORIGIN__ : undefined
  );
  if (definedOrigin) return definedOrigin;

  return DEFAULT_PRODUCTION_ORIGIN;
}
