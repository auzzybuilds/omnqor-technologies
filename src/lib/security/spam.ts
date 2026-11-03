const BLOCKED_PATTERNS = [
  /\bviagra\b/i,
  /\bcrypto\s*airdrop\b/i,
  /\bcasino\b/i,
  /https?:\/\/\S+\s+https?:\/\/\S+\s+https?:\/\/\S+/i,
];

export function looksLikeSpam(input: {
  email?: string;
  message?: string;
  website?: string;
}): boolean {
  // Honeypot field — bots often fill hidden "website"
  if (input.website && input.website.trim().length > 0) {
    return true;
  }

  const blob = `${input.email ?? ""} ${input.message ?? ""}`;
  return BLOCKED_PATTERNS.some((pattern) => pattern.test(blob));
}
