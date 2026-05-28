// Utility to handle base URL for GitHub Pages deployment
// Reads the base path from astro.config.mjs

const BASE_PATH = '/robotics-website';

export function getBaseUrl(path: string): string {
  // Remove leading slash to avoid double slashes
  const cleanPath = path.charAt(0) === '/' ? path : '/' + path;
  return BASE_PATH + cleanPath;
}

export function getAbsoluteUrl(path: string): string {
  const site = 'https://aiven.github.io';
  return site + getBaseUrl(path);
}
