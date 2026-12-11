import React from 'react';
import { Clock, Handshake, Layers, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig, type WhyChooseUsItem } from '../config/siteConfig';

const iconMap: Record<WhyChooseUsItem['icon'], React.FC<{ className?: string }>> = {
  shield: ShieldCheck,
  layers: Layers,
  clock: Clock,
  handshake: Handshake,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#0F234A] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-wide text-[#E3C598]">
            Our Core Strengths
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {siteConfig.whyChooseUs.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/78 sm:text-lg">
            {siteConfig.whyChooseUs.supportingText}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChooseUs.items.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.52,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-lg border border-white/12 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#E3C598]/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#E3C598]/15 text-[#E3C598] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E3C598] group-hover:text-[#0F234A]">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#E3C598]/70">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
