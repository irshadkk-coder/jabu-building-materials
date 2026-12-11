import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { productGroupFilters, type ProductGroup } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onSelectProductGroup: (group: ProductGroup) => void;
}

const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;

const headingContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.085,
    },
  },
};

const headingWordVariants: Variants = {
  hidden: (prefersReduced: boolean) => ({
    opacity: 0,
    y: prefersReduced ? 0 : 24,
    filter: prefersReduced ? 'blur(0px)' : 'blur(7px)',
  }),
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.58,
      ease: EASE_ARCHITECTURAL,
    },
  },
};

export const Hero: React.FC<HeroProps> = ({ onSelectProductGroup }) => {
  const [heroImageError, setHeroImageError] = useState(false);
  const [isHeadingRevealed, setIsHeadingRevealed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const whatsappUrl = buildWhatsAppUrl();
  const headingWords = siteConfig.hero.heading.split(' ');
  const showShimmer = isHeadingRevealed || prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const handleDivisionClick = (group: ProductGroup) => {
    onSelectProductGroup(group);
    const productsEl = document.getElementById('products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[640px] lg:min-h-[86vh] flex-col justify-between overflow-hidden bg-[#091733] pt-24 text-white"
    >
      {/* Background Architectural Photograph with Entrance Zoom + Scroll Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {!heroImageError ? (
          <motion.img
            src={siteConfig.hero.imagePath}
            alt={siteConfig.hero.imageAlt}
            referrerPolicy="no-referrer"
            initial={{ scale: 1.12, opacity: 0.6 }}
            animate={{ scale: 1.02, opacity: 1 }}
            transition={{ duration: 1.5, ease: EASE_ARCHITECTURAL }}
            onError={() => setHeroImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#091733] via-[#0F234A] to-[#1B3466]" />
        )}

        {/* Measured Contrast Scrim for WCAG AAA Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#091733]/92 via-[#0F234A]/78 to-[#0F234A]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091733]/85 via-transparent to-[#091733]/35" />
      </motion.div>

      {/* Main Hero Content with Word-by-Word Cinematic Reveal + Subtle Sand Shimmer */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            className="mb-5 text-sm font-medium tracking-wide text-[#E3C598]"
          >
            {siteConfig.hero.locationLabel}
          </motion.p>

          <motion.h1
            variants={headingContainerVariants}
            initial="hidden"
            animate="visible"
            aria-label={siteConfig.hero.heading}
            className={`text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.1] tracking-tight ${
              showShimmer ? 'hero-shimmer-text' : 'text-[#F3EFE8]'
            }`}
          >
            {showShimmer
              ? siteConfig.hero.heading
              : headingWords.map((word, index) => (
                  <React.Fragment key={`${word}-${index}`}>
                    <motion.span
                      aria-hidden="true"
                      custom={prefersReducedMotion}
                      variants={headingWordVariants}
                      onAnimationComplete={
                        index === headingWords.length - 1
                          ? () => setIsHeadingRevealed(true)
                          : undefined
                      }
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {word}
                    </motion.span>
                    {index < headingWords.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ))}
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.48, delay: 1.08, ease: EASE_ARCHITECTURAL }}
            aria-hidden="true"
            className="mt-6 h-[2px] w-16 origin-left bg-[#E3C598]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 1.18, ease: EASE_ARCHITECTURAL }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg"
          >
            {siteConfig.hero.supportingText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 1.38, ease: EASE_ARCHITECTURAL }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#products"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#E3C598] px-6 py-3.5 text-sm font-bold text-[#0F234A] whitespace-nowrap transition-colors duration-200 hover:bg-[#d8b783]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-colors duration-200 hover:border-[#E3C598] hover:bg-white/18"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E3C598]" />
              <span>{siteConfig.hero.secondaryCta}</span>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Architectural Trade Quick-Jump Bar with Staggered Tile Entrance */}
      <div className="relative z-10 border-t border-white/15 bg-[#091733]/78 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {productGroupFilters
            .filter((g) => g.id !== 'all')
            .map((division, idx) => (
              <motion.button
                key={division.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.44 + idx * 0.07,
                  ease: EASE_ARCHITECTURAL,
                }}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleDivisionClick(division.id)}
                className="group flex min-h-[58px] items-center justify-between gap-2 px-4 py-4 text-left transition-colors sm:px-6"
              >
                <div className="min-w-0">
                  <span className="block text-xs font-medium tabular-nums text-[#E3C598]/85">
                    0{idx + 1}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-white">
                    {division.label}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#E3C598]" />
              </motion.button>
            ))}
        </div>
      </div>
    </section>
  );
};
