/**
 * Normalizes and validates Indian mobile numbers to E.164 format (+91XXXXXXXXXX).
 * Accepts: 9876543210, 09876543210, 919876543210, +919876543210 (with spaces/dashes).
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-()]/g, "");

  let tenDigit: string | null = null;
  if (/^\+91[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits.slice(3);
  } else if (/^91[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits.slice(2);
  } else if (/^0[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits.slice(1);
  } else if (/^[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits;
  }

  return tenDigit ? `+91${tenDigit}` : null;
}
