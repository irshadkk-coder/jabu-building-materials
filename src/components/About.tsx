import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

export const About: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Company Introduction & Quality Commitment */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#C9A66E]">
                {siteConfig.about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-[#0F234A] sm:text-4xl"
              >
                {siteConfig.about.heading}
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="mt-5 h-[2px] w-14 origin-left bg-[#E3C598]"
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#202A38]/85">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#202A38]/10 pt-8 sm:grid-cols-2">
              {siteConfig.about.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: 0.18 + idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <h3 className="text-base font-bold text-[#0F234A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526074]">
                    {pillar.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F234A] transition-colors hover:text-[#1B3466]"
              >
                <span>Browse All 13 Material Categories</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-[#526074] underline decoration-[#E3C598] decoration-2 underline-offset-4 transition-colors hover:text-[#0F234A]"
              >
                Speak With Our Team
              </a>
            </div>
          </motion.div>

          {/* Right Column: Warehouse Photography with Smooth Scroll Parallax */}
          <motion.div
            ref={mediaRef}
            initial={{ opacity: 0, x: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-lg border border-[#202A38]/10 bg-[#F7F8FA]">
              {!imageError ? (
                <motion.img
                  src={siteConfig.about.imagePath}
                  alt={siteConfig.about.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ y: imageY }}
                  onError={() => setImageError(true)}
                  className="h-[118%] w-full -mt-[9%] object-cover will-change-transform"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-[#0F234A] p-8 text-center text-white">
                  <span className="text-sm font-semibold text-[#E3C598]">
                    JABU Building Materials Trading
                  </span>
                  <p className="mt-2 max-w-xs text-sm text-white/75">
                    Warehouse &amp; Supply Operations — United Arab Emirates
                  </p>
                </div>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#526074]">
              <span>Building Materials Distribution</span>
              <span>United Arab Emirates</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
