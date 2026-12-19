/**
 * Client-side anti-scraping email assembly utility.
 * Encoded segments prevent automated HTML scrapers from harvesting
 * the developer support address from static initial markup.
 */

const LOCAL_PART_CODES = [104, 97, 105, 108, 101, 121, 101, 115, 117, 115, 54, 48, 53] as const;
const SEPARATOR_CODE = 64;
const DOMAIN_CODES = [103, 109, 97, 105, 108, 46, 99, 111, 109] as const;

function decodeCodes(codes: readonly number[]): string {
  return String.fromCharCode(...codes);
}

/**
 * Dynamically assembles the official alloy store developer support address
 * strictly on explicit user interaction in the browser.
 */
export function assembleSupportEmail(): string {
  const local = decodeCodes(LOCAL_PART_CODES);
  const sep = String.fromCharCode(SEPARATOR_CODE);
  const domain = decodeCodes(DOMAIN_CODES);
  return `${local}${sep}${domain}`;
}

/**
 * Constructs a dynamic mailto: URI with an optional pre-filled subject line.
 */
export function buildSupportMailto(subject?: string): string {
  const address = assembleSupportEmail();
  if (!subject) {
    return `mailto:${address}`;
  }
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Returns a human-readable redacted hint for initial static rendering
 * so the real email string never appears in server-rendered HTML.
 */
export function getRedactedSupportHint(): string {
  return 'Official developer support · Click to reveal address';
}
