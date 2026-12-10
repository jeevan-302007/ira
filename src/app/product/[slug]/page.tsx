import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, MOCK_PRODUCTS } from "@/lib/mockData";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurityCertificationBlock } from "@/components/product/PurityCertificationBlock";
import { AddToCartSection } from "@/components/product/AddToCartSection";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { calculateProductPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.metaTitle || `${product.name} | Ira Silver`,
    description: product.metaDescription || product.shortDescription || undefined,
    openGraph: {
      title: product.name,
      description: product.shortDescription || product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

export async function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Calculate pricing for JSON-LD schema
  const initialPrice = calculateProductPrice({
    weightInGrams: product.minWeight,
    silverRatePerGram: product.basePricePerGram,
    makingChargeType: product.makingChargeType,
    makingChargeValue: product.makingChargeValue,
  });

  // Related products from the same category or general collection
  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category.slug === product.category.slug
  ).slice(0, 4);

  // Fallback if less than 3 in category
  const finalRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : MOCK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  // Structured Data (JSON-LD) for SEO Rich Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription || product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "Ira Silver",
    },
    offers: {
      "@type": "Offer",
      url: `https://irsilver.com/product/${product.slug}`,
      priceCurrency: "INR",
      price: initialPrice.totalPrice,
      availability:
        product.stockStatus === "OUT_OF_STOCK"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Ira Silver",
      },
    },
    ...(product.averageRating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.averageRating,
        reviewCount: product._count?.reviews || 1,
      },
    }),
  };

  return (
    <div className="py-6 sm:py-10">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          items={[
            { label: "Shop", href: "/shop" },
            {
              label: product.category.name,
              href: `/shop/${product.category.slug}`,
            },
            { label: product.name },
          ]}
          className="mb-4 sm:mb-6"
        />

        {/* Product Main Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Image Gallery (5 cols) */}
          <div className="lg:col-span-6">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
          </div>

          {/* Right Column: Details & Purchase Actions (6 cols) */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-maroon font-sans">
                {product.category.name} Collection
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-text mt-1.5 leading-tight">
                {product.name}
              </h1>
              {product.shortDescription && (
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {product.shortDescription}
                </p>
              )}
            </div>

            {/* Silver Purity & BIS Certification Block */}
            <PurityCertificationBlock
              purity={product.purity}
              hallmarkCertified={product.hallmarkCertified}
              huid={product.huid}
            />

            {/* Interactive Add to Cart & Price Recalculation Section */}
            <AddToCartSection product={product} />

            {/* Product Specifications & Story Tabs */}
            <div className="border-t border-border-light pt-6 space-y-4">
              <h2 className="font-serif text-lg font-semibold text-text">
                Craftsmanship & Heritage Details
              </h2>
              <div className="prose prose-sm text-text-secondary leading-relaxed font-sans">
                <p>{product.description}</p>
              </div>

              {/* Specifications Grid */}
              <div className="mt-4 rounded-lg bg-ivory-warm p-4 border border-border-light text-xs grid grid-cols-2 gap-3">
                <div>
                  <span className="text-text-muted">Metal Purity:</span>
                  <p className="font-semibold text-text">
                    {product.purity === "SILVER_999" ? "999 Fine Silver (99.9%)" : "925 Sterling Silver (92.5%)"}
                  </p>
                </div>
                <div>
                  <span className="text-text-muted">BIS Hallmark:</span>
                  <p className="font-semibold text-text">
                    {product.hallmarkCertified ? "Verified Govt. HUID Stamped" : "Certified Assay"}
                  </p>
                </div>
                <div>
                  <span className="text-text-muted">Weight Range:</span>
                  <p className="font-semibold text-text">
                    {product.minWeight}g {product.maxWeight ? `to ${product.maxWeight}g` : ""}
                  </p>
                </div>
                <div>
                  <span className="text-text-muted">Dispatch Time:</span>
                  <p className="font-semibold text-text">Dispatches in 24–48 Hours</p>
                </div>
              </div>
            </div>

            {/* Customer Reviews Section */}
            {product.reviews && product.reviews.length > 0 && (
              <div className="border-t border-border-light pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-text">
                    Verified Customer Reviews
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-brass">
                    <span>★</span>
                    <span className="font-semibold text-text">
                      {product.averageRating?.toFixed(1) || "5.0"}
                    </span>
                    <span className="text-text-muted">
                      ({product.reviews.length})
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-lg border border-border-light bg-white p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-text">
                          {rev.customer.name || "Verified Buyer"}
                        </span>
                        <span className="text-[10px] text-text-muted">
                          {rev.createdAt}
                        </span>
                      </div>
                      <div className="flex text-gold text-xs" aria-label={`${rev.rating} out of 5 stars`}>
                        {"★".repeat(rev.rating)}
                      </div>
                      {rev.title && (
                        <p className="text-xs font-semibold text-text">
                          {rev.title}
                        </p>
                      )}
                      {rev.body && (
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {rev.body}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Curated Recommendations */}
        {finalRelated.length > 0 && (
          <section className="mt-16 sm:mt-24 border-t border-border-light pt-12 sm:pt-16">
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold">
                Complete Your Look
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text mt-1">
                You May Also Cherish
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {finalRelated.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
