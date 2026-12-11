import React from 'react';
import { Quote, UserRound } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

export const ManagingDirector: React.FC = () => {
  const { managingDirector } = siteConfig;

  return (
    <section
      id="managing-director"
      aria-labelledby="managing-director-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait Photograph Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-lg border border-[#202A38]/12 bg-[#F7F8FA] transition-shadow duration-300 hover:shadow-md">
              {managingDirector.photoUrl ? (
                <img
                  src={managingDirector.photoUrl}
                  alt={`${managingDirector.namePlaceholder}, ${managingDirector.designation}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Managing Director photograph placeholder"
                  className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-b from-[#F7F8FA] to-[#EDF0F5] p-8 text-center"
                >
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#0F234A]/15 bg-white text-[#0F234A]/65 shadow-xs">
                    <UserRound className="h-11 w-11 stroke-[1.5]" />
                  </div>
                  <p className="mt-6 text-sm font-semibold text-[#0F234A]">
                    Portrait Photograph Placeholder
                  </p>
                  <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#526074]">
                    Official Managing Director photograph will be placed here upon client handover.
                  </p>
                </div>
              )}

              <div className="border-t border-[#202A38]/10 bg-white px-6 py-4">
                <p className="text-base font-bold text-[#0F234A]">
                  {managingDirector.namePlaceholder}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#526074]">
                  {managingDirector.designation} · {managingDirector.companyName}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Quote & Leadership Profile */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold tracking-wide text-[#C9A66E]">
              {managingDirector.sectionLabel}
            </p>
            <h2
              id="managing-director-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F234A] sm:text-4xl"
            >
              Message from the Managing Director
            </h2>

            <div className="mt-8 rounded-lg border border-[#202A38]/10 bg-[#F7F8FA] p-8 sm:p-10">
              <div className="flex items-center gap-4">
                <Quote
                  aria-hidden="true"
                  className="h-9 w-9 shrink-0 text-[#C9A66E]"
                />
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="h-[2px] w-16 origin-left bg-[#E3C598]"
                />
              </div>
              <blockquote className="mt-5 text-2xl font-bold leading-snug tracking-tight text-[#0F234A] sm:text-3xl">
                “{managingDirector.quote}”
              </blockquote>

              <div className="mt-8 border-t border-[#202A38]/10 pt-6">
                <p className="text-base font-bold text-[#0F234A]">
                  {managingDirector.namePlaceholder}
                </p>
                <p className="mt-1 text-sm text-[#526074]">
                  {managingDirector.designation}, {managingDirector.companyName}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#526074]">
              {managingDirector.bioPlaceholder}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
