import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { formatPrice, calculateProductPrice } from "@/lib/utils";
import { PURITY_LABELS } from "@/lib/constants";
import type { ProductListItem } from "@/types";

interface ProductCardProps {
  product: ProductListItem;
  className?: string;
  priority?: boolean;
}

export function ProductCard({
  product,
  className,
  priority = false,
}: ProductCardProps) {
  const price = calculateProductPrice({
    weightInGrams: product.minWeight,
    silverRatePerGram: product.basePricePerGram,
    makingChargeType: product.makingChargeType,
    makingChargeValue: product.makingChargeValue,
  });

  const stockLabel =
    product.stockStatus === "OUT_OF_STOCK"
      ? "Sold Out"
      : product.stockStatus === "LOW_STOCK"
        ? "Few Left"
        : product.stockStatus === "MADE_TO_ORDER"
          ? "Made to Order"
          : null;

  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn(
        "group block rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-md",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-ivory-muted">
        {product.images[0] ? (
          <>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover transition-all duration-700 ease-out group-hover:scale-105",
                product.images[1] ? "group-hover:opacity-0" : ""
              )}
              priority={priority}
            />
            {product.images[1] && (
              <Image
                src={product.images[1]}
                alt={`${product.name} alternate view`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-all duration-700 ease-out opacity-0 group-hover:opacity-100 group-hover:scale-105"
              />
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-text-muted">
            <svg
              className="h-12 w-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}

        {/* Badges overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.hallmarkCertified && (
            <Badge variant="gold" className="text-[10px]">
              BIS Hallmarked
            </Badge>
          )}
          {stockLabel && (
            <Badge
              variant={
                product.stockStatus === "OUT_OF_STOCK" ? "error" : "warning"
              }
              className="text-[10px]"
            >
              {stockLabel}
            </Badge>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-3 sm:p-4 space-y-1.5">
        {/* Category */}
        <p className="text-[11px] uppercase tracking-wider text-text-muted font-sans">
          {product.category.name}
        </p>

        {/* Name */}
        <h3 className="font-serif text-sm sm:text-base font-semibold text-text line-clamp-2 group-hover:text-maroon transition-colors">
          {product.name}
        </h3>

        {/* Purity */}
        <p className="text-xs text-text-muted">
          {PURITY_LABELS[product.purity]}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-base sm:text-lg font-semibold text-text">
            {formatPrice(price.totalPrice)}
          </span>
          {product.minWeight && (
            <span className="text-xs text-text-muted">
              ({product.minWeight}g)
            </span>
          )}
        </div>

        {/* Rating */}
        {product.averageRating && product._count?.reviews ? (
          <div className="flex items-center gap-1 text-xs text-text-muted">
            <span className="text-gold" aria-hidden="true">
              ★
            </span>
            <span>
              {product.averageRating.toFixed(1)} ({product._count.reviews})
            </span>
          </div>
        ) : null}
      </div>
    </Link>
  );
}
