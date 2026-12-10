
/**
 * Format price in Indian Rupees
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate product price with making charges and GST
 */
export function calculateProductPrice({
  weightInGrams,
  silverRatePerGram,
  makingChargeType,
  makingChargeValue,
}: {
  weightInGrams: number;
  silverRatePerGram: number;
  makingChargeType: 'PERCENTAGE' | 'FLAT_PER_GRAM' | 'FLAT_MINIMUM';
  makingChargeValue: number;
}) {
  const silverValue = weightInGrams * silverRatePerGram;

  let makingCharge: number;
  switch (makingChargeType) {
    case 'PERCENTAGE':
      makingCharge = silverValue * (makingChargeValue / 100);
      break;
    case 'FLAT_PER_GRAM':
      makingCharge = weightInGrams * makingChargeValue;
      break;
    case 'FLAT_MINIMUM':
      makingCharge = makingChargeValue;
      break;
  }

  const gstOnSilver = silverValue * 0.03;   // 3% GST on silver
  const gstOnMaking = makingCharge * 0.05;   // 5% GST on making
  const totalGst = gstOnSilver + gstOnMaking;
  const totalPrice = silverValue + makingCharge + totalGst;

  return {
    silverValue: Math.round(silverValue),
    makingCharge: Math.round(makingCharge),
    gstOnSilver: Math.round(gstOnSilver),
    gstOnMaking: Math.round(gstOnMaking),
    totalGst: Math.round(totalGst),
    totalPrice: Math.round(totalPrice),
  };
}

/**
 * Generate a unique order number
 */
export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `IRA-${timestamp}${random}`;
}

/**
 * Slugify a string for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '…';
}

/**
 * cn utility (Tailwind class merging) - simple version without tailwind-merge dependency
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
