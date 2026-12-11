import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  productCategories,
  productGroupFilters,
  type ProductGroup,
} from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCard } from './ProductCard';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductsProps {
  selectedGroup: ProductGroup;
  onSelectGroup: (group: ProductGroup) => void;
}

export const Products: React.FC<ProductsProps> = ({
  selectedGroup,
  onSelectGroup,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return productCategories.filter((category) => {
      const matchesGroup =
        selectedGroup === 'all' || category.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!query) return true;

      return (
        category.title.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query) ||
        category.groupLabel.toLowerCase().includes(query) ||
        category.items.some((item) => item.toLowerCase().includes(query))
      );
    });
  }, [selectedGroup, searchQuery]);

  const handleResetFilters = () => {
    onSelectGroup('all');
    setSearchQuery('');
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-[#F7F8FA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#C9A66E]">
              Product Catalogue
            </p>
            <h2
              id="products-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F234A] sm:text-4xl"
            >
              Our Products
            </h2>
            <p className="mt-3 text-base text-[#526074] sm:text-lg">
              Explore Our Wide Range of Quality Building Materials.
            </p>
          </div>

          {/* Search Input for Rapid Material Lookup */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="product-search" className="sr-only">
              Search product categories or materials
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526074]"
            />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search categories or materials..."
              className="h-11 w-full rounded-md border border-[#202A38]/15 bg-white pl-10 pr-9 text-sm text-[#202A38] placeholder:text-[#526074]/75 transition-colors focus:border-[#0F234A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear product search"
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#526074] hover:bg-[#F7F8FA] hover:text-[#0F234A]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Interactive Trade Filter Bar with Animated Active Pill */}
        <div
          role="tablist"
          aria-label="Filter product categories by trade"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#202A38]/10 py-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            {productGroupFilters.map((filter) => {
              const isSelected = selectedGroup === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectGroup(filter.id)}
                  className={`relative min-h-[40px] rounded-md border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    isSelected
                      ? 'border-transparent text-white'
                      : 'border-[#202A38]/12 bg-white text-[#202A38] hover:border-[#0F234A]/40 hover:text-[#0F234A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeTradeFilterBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#0F234A]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#526074] tabular-nums">
            Showing <strong className="font-semibold text-[#0F234A]">{filteredCategories.length}</strong> of{' '}
            <strong className="font-semibold text-[#0F234A]">{productCategories.length}</strong> categories
          </p>
        </div>

        {/* Product Categories Grid (All 13 Categories Displayed by Default) */}
        <AnimatePresence mode="wait">
          {filteredCategories.length > 0 ? (
            <motion.div
              key={selectedGroup}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              data-testid="products-grid"
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3"
            >
              {filteredCategories.map((category, idx) => (
                <ProductCard
                  key={category.id}
                  category={category}
                  animationIndex={idx}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty-products"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-10 rounded-lg border border-[#202A38]/10 bg-white px-6 py-14 text-center"
            >
              <h3 className="text-lg font-bold text-[#0F234A]">
                No matching material categories found
              </h3>
              <p className="mt-2 text-sm text-[#526074]">
                Try adjusting your search keyword or view all 13 building material categories.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#0F234A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B3466]"
              >
                Show All Categories
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Material List Enquiry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#202A38]/10 bg-white p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h3 className="text-lg font-bold text-[#0F234A]">
              Sourcing multiple material categories for a project?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#526074]">
              Share your material requirements or bill of quantities directly with our sales desk on WhatsApp for prompt product assistance.
            </p>
          </div>
          <motion.a
            href={buildWhatsAppUrl(
              'Hello JABU, I have a project material list across multiple categories and would like to enquire for details.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#0F234A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1B3466]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E3C598]" />
            <span>Send Project Enquiry</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
