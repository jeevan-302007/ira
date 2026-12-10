// Silver purity labels
export const PURITY_LABELS = {
  SILVER_800: '800 Silver',
  SILVER_925: '925 Sterling Silver',
  SILVER_999: '999 Fine Silver',
} as const;

// GST rates (as of 2024 — verify before going live)
export const GST_RATE_SILVER = 0.03; // 3% on silver value
export const GST_RATE_MAKING = 0.05;  // 5% on making charges

// Indian ring sizes (standard)
export const INDIAN_RING_SIZES = Array.from({ length: 26 }, (_, i) => i + 5); // 5 to 30

// US ring size equivalents (approximate)
export const US_RING_SIZE_MAP: Record<number, number> = {
  5: 3, 6: 3.5, 7: 4, 8: 4.5, 9: 5, 10: 5.5,
  11: 6, 12: 6.5, 13: 7, 14: 7.5, 15: 8, 16: 8.5,
  17: 9, 18: 9.5, 19: 10, 20: 10.5, 21: 11, 22: 11.5,
  23: 12, 24: 12.5, 25: 13, 26: 13.5, 27: 14, 28: 14.5,
  29: 15, 30: 15.5,
};

// Categories
export const CATEGORIES = [
  { name: 'Rings', slug: 'rings', icon: 'ring' },
  { name: 'Earrings', slug: 'earrings', icon: 'earring' },
  { name: 'Bangles', slug: 'bangles', icon: 'bangle' },
  { name: 'Chains', slug: 'chains', icon: 'chain' },
  { name: 'Idols', slug: 'idols', icon: 'idol' },
  { name: 'Gifting', slug: 'gifting', icon: 'gift' },
] as const;

// Trust badges for product pages
export const TRUST_BADGES = [
  { label: 'Certified Silver', icon: 'shield-check' },
  { label: 'Insured Shipping', icon: 'truck' },
  { label: '7-Day Returns', icon: 'refresh-ccw' },
  { label: 'BIS Hallmarked', icon: 'stamp' },
] as const;

// Shipping
export const FREE_SHIPPING_THRESHOLD = 999; // Free shipping above ₹999
export const STANDARD_SHIPPING_CHARGE = 49;

// Currency
export const CURRENCY = {
  code: 'INR',
  symbol: '₹',
  locale: 'en-IN',
} as const;

// Site
export const SITE_NAME = 'Ira Silver';
export const SITE_TAGLINE = 'Silver Jewellery Rooted in Tradition';
