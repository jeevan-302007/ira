// ─── Product Types ───────────────────────────────────────

export type Purity = "SILVER_800" | "SILVER_925" | "SILVER_999";
export type MakingChargeType = "PERCENTAGE" | "FLAT_PER_GRAM" | "FLAT_MINIMUM";
export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK" | "MADE_TO_ORDER";
export type VariantType = "RING_SIZE" | "WEIGHT" | "COLOR";

export interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  images: string[];
  basePricePerGram: number;
  minWeight: number;
  purity: Purity;
  hallmarkCertified: boolean;
  stockStatus: StockStatus;
  makingChargeType: MakingChargeType;
  makingChargeValue: number;
  isFeatured: boolean;
  isActive?: boolean;
  category: {
    name: string;
    slug: string;
  };
  _count?: {
    reviews: number;
  };
  averageRating?: number;
}

export interface ProductDetail extends ProductListItem {
  description: string;
  maxWeight: number | null;
  huid: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  variants: ProductVariant[];
  reviews: ReviewSummary[];
  certificateAssets: CertificateAssetInfo[];
}

export interface ProductVariant {
  id: string;
  type: VariantType;
  label: string;
  value: string;
  additionalPrice: number;
  stockQuantity: number;
  isActive: boolean;
}

export interface CertificateAssetInfo {
  id: string;
  type: "HALLMARK_CERTIFICATE" | "PURITY_REPORT" | "OTHER";
  fileUrl: string;
  fileName: string;
}

// ─── Cart Types ──────────────────────────────────────────

export interface CartItemData {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  selectedWeight: number | null;
  selectedRingSize: string | null;
  product: ProductListItem;
  variant: ProductVariant | null;
}

export interface CartSummary {
  items: CartItemData[];
  subtotal: number;
  shippingCharge: number;
  gstAmount: number;
  totalAmount: number;
  itemCount: number;
}

// ─── Order Types ─────────────────────────────────────────

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface OrderSummary {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  itemCount: number;
  createdAt: string;
}

export interface OrderDetail extends OrderSummary {
  items: OrderItemDetail[];
  shippingAddress: AddressData;
  subtotal: number;
  shippingCharge: number;
  gstAmount: number;
  trackingNumber: string | null;
  trackingUrl: string | null;
  paymentMethod: string | null;
}

export interface OrderItemDetail {
  id: string;
  productName: string;
  productSlug: string;
  variantDescription: string | null;
  quantity: number;
  weightInGrams: number;
  unitPrice: number;
  totalPrice: number;
  ringSize: string | null;
}

// ─── Customer & Address Types ────────────────────────────

export interface CustomerProfile {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  image: string | null;
}

export interface AddressData {
  id?: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

// ─── Review Types ────────────────────────────────────────

export interface ReviewSummary {
  id: string;
  rating: number;
  title: string | null;
  body: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
  customer: {
    name: string | null;
  };
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: Record<number, number>;
}

// ─── Filter & Search Types ───────────────────────────────

export interface ProductFilters {
  category?: string;
  purity?: Purity[];
  minPrice?: number;
  maxPrice?: number;
  minWeight?: number;
  maxWeight?: number;
  ringSize?: string;
  sortBy?: "price_asc" | "price_desc" | "newest" | "popular" | "rating";
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ─── Price Calculation Types ─────────────────────────────

export interface PriceBreakdown {
  silverValue: number;
  makingCharge: number;
  gstOnSilver: number;
  gstOnMaking: number;
  totalGst: number;
  totalPrice: number;
}

// ─── API Response Types ──────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Form Types ──────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface CheckoutFormData {
  shippingAddress: AddressData;
  billingAddress?: AddressData;
  sameAsShipping: boolean;
  notes?: string;
}
