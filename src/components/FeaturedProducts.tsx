import { motion } from 'framer-motion';
import { MessageCircle, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { FEATURED_PRODUCTS, type Product } from '../data/products';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildProductWhatsAppUrl } from '../data/business';

interface FeaturedProductsProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onEnquireProduct: (productName: string) => void;
}

export function FeaturedProducts({
  selectedCategory,
  onSelectCategory,
  onEnquireProduct,
}: FeaturedProductsProps) {
  const categoryOptions = [
    { id: 'all', name: 'All Products' },
    ...PRODUCT_CATEGORIES.filter((cat) =>
      FEATURED_PRODUCTS.some((prod) => prod.categoryId === cat.id)
    ).map((cat) => ({ id: cat.id, name: cat.name })),
  ];

  const filteredProducts: Product[] =
    selectedCategory === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  const displayProducts =
    filteredProducts.length > 0 ? filteredProducts : FEATURED_PRODUCTS;

  return (
    <section
      id="products"
      className="relative border-t border-[#272730] bg-[#141418] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
              Popular Products
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
              Featured Event Machines &amp; Mascot Costumes
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#A3A098] leading-relaxed border-l border-[#D4B475]/50 pl-4">
            Product cards below carry sample editable details for reference. Click{' '}
            <strong className="text-[#F5F2EB] font-medium">Enquire Now</strong> on WhatsApp for
            confirmed specifications, ready stock, and all-India transport rates.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="mb-10 flex flex-wrap items-center gap-2 border-y border-[#272730] py-4"
          role="group"
          aria-label="Filter featured products by category"
        >
          <span className="mr-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A098]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D4B475]" />
            Filter:
          </span>
          {categoryOptions.map((cat) => {
            const active =
              selectedCategory === cat.id ||
              (filteredProducts.length === 0 && cat.id === 'all');
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.14em] transition-colors border ${
                  active
                    ? 'border-[#D4B475] bg-[#D4B475] text-[#0B0B0D] font-semibold'
                    : 'border-[#272730] bg-[#0B0B0D] text-[#A3A098] hover:border-[#D4B475]/50 hover:text-[#F5F2EB]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
          {selectedCategory !== 'all' && filteredProducts.length === 0 && (
            <span className="ml-auto font-mono text-[11px] text-[#D4B475]">
              Showing full featured range — enquire directly for this category
            </span>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              className="group flex flex-col justify-between border border-[#272730] bg-[#0B0B0D] transition-colors duration-300 hover:border-[#D4B475]/60"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#19191F] border-b border-[#272730]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 border border-[#D4B475]/40 bg-[#0B0B0D]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B475]">
                    {product.categoryLabel}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A3A098] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Editable Sample Specifications */}
                  <div className="mt-5 border-t border-[#272730] pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8F7748] mb-2.5">
                      Sample Details (Editable)
                    </p>
                    <dl className="space-y-2">
                      {product.sampleSpecifications.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-baseline justify-between gap-3 text-xs border-b border-[#272730]/50 pb-1.5"
                        >
                          <dt className="text-[#706D66] shrink-0">{spec.label}</dt>
                          <dd className="text-right text-[#D8D4CB] font-mono text-[11px]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-2.5 text-[11px] text-[#706D66] italic">
                      {product.sampleNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={buildProductWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D4B475] bg-[#D4B475] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0D] transition-colors hover:bg-[#E6CC98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => onEnquireProduct(product.name)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#272730] bg-[#141418] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F2EB] transition-colors hover:border-[#D4B475] hover:text-[#D4B475]"
                  title="Pre-fill enquiry form below"
                >
                  <span>Enquiry Form</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
