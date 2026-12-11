import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProductCategory } from '../data/products';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductIllustration } from './ProductIllustration';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  category: ProductCategory;
  animationIndex: number;
}

const EASE_FLOAT_OUT = [0.22, 1, 0.36, 1] as const;

export const ProductCard: React.FC<ProductCardProps> = ({
  category,
  animationIndex,
}) => {
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const enquiryMessage = buildProductEnquiryMessage(category.title);
  const whatsappUrl = buildWhatsAppUrl(enquiryMessage);
  const staggerDelay = prefersReducedMotion ? 0 : (animationIndex % 3) * 0.085;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: prefersReducedMotion ? 0 : 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: prefersReducedMotion ? 0.2 : 0.62,
          delay: staggerDelay,
          ease: EASE_FLOAT_OUT,
        },
      }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -40px 0px' }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -6, transition: { duration: 0.22, ease: 'easeOut' } }
      }
      transition={{ duration: 0.22, ease: 'easeOut' }}
      data-testid={`product-card-${category.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#202A38]/10 bg-white transition-shadow duration-300 hover:border-[#0F234A]/25 hover:shadow-lg"
    >
      {/* Visual Header (4:3 Photographic or Architectural Technical Plate) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F234A]">
        {category.imagePath && !imageError ? (
          <img
            src={category.imagePath}
            alt={category.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : category.technicalVisual ? (
          <ProductIllustration
            type={category.technicalVisual}
            label={category.imageAlt}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0F234A] p-6 text-center text-white">
            <span className="text-xs font-semibold tabular-nums text-[#E3C598]">
              {category.index}
            </span>
            <span className="mt-1 text-base font-bold">{category.title}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#526074]">
          <span className="font-semibold tabular-nums text-[#C9A66E]">
            {category.index}
          </span>
          <span aria-hidden="true">·</span>
          <span>{category.groupLabel}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0F234A] transition-colors duration-200 group-hover:text-[#1B3466]">
          {category.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#526074]">
          {category.description}
        </p>

        {/* Product Scope List (Unboxed clean typography, no prices or brands) */}
        <div className="mt-5 flex-1 border-t border-[#202A38]/8 pt-4">
          <p className="text-xs font-semibold text-[#0F234A]/75">
            Available Range
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-y-1.5 text-sm text-[#202A38]/85 sm:grid-cols-2 sm:gap-x-3">
            {category.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A66E] transition-transform duration-200 group-hover:scale-125"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Category-Specific WhatsApp Enquiry CTA */}
        <div className="mt-6 pt-2">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.97 }}
            aria-label={`Enquire on WhatsApp about ${category.title}`}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#0F234A] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F234A] whitespace-nowrap transition-colors duration-200 hover:bg-[#0F234A] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span>Enquire on WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
};
