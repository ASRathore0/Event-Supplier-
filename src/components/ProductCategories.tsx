import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';

interface ProductCategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export function ProductCategories({ onSelectCategory }: ProductCategoriesProps) {
  const handleExploreCategory = (categoryId: string) => {
    onSelectCategory(categoryId);
    const target = document.getElementById('products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="categories"
      className="relative border-t border-[#272730] bg-[#0B0B0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
              Our Product Range
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
              Complete Event &amp; Party Equipment Under One Roof.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#A3A098] leading-relaxed">
            Supplying Indian wedding planners, tent houses, DJs, and event decorators with foam
            and bubble machines, SFX units, mascot costumes, and stage lighting.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            // Make the first two flagship categories span 6 cols on desktop, and remaining 5 form a refined 4/4/4 + 6/6 editorial layout
            const spanClass =
              idx < 2
                ? 'lg:col-span-6'
                : idx < 5
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className={`${spanClass} group relative overflow-hidden border border-[#272730] bg-[#141418] transition-colors duration-300 hover:border-[#D4B475]/60`}
              >
                <button
                  type="button"
                  onClick={() => handleExploreCategory(category.id)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4B475]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#19191F]">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/35 to-transparent"
                    />
                    <span className="absolute top-4 left-4 border border-[#D4B475]/40 bg-[#0B0B0D]/80 px-2.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#D4B475]">
                      {category.index}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#D4B475]">
                        {category.name}
                      </h3>
                      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#272730] text-[#D4B475] transition-all duration-300 group-hover:border-[#D4B475] group-hover:bg-[#D4B475] group-hover:text-[#0B0B0D]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[#A3A098] leading-relaxed">
                      {category.shortDescription}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B475]">
                      <span>Explore Category</span>
                      <span className="h-px w-6 bg-[#D4B475]/60 transition-all duration-300 group-hover:w-10" />
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
