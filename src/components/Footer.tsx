import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { productCategories } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#091733] text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="JABU Building Materials Trading — Back to top"
              className="inline-block rounded-sm"
            >
              <img
                src={siteConfig.company.logoPath}
                alt={siteConfig.company.logoAlt}
                width={1280}
                height={380}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-11 w-auto rounded-[3px] object-contain ring-1 ring-white/15"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Supplying quality building materials across the UAE with reliability, commitment, and responsive service.
            </p>
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#E3C598] px-4 py-2.5 text-sm font-semibold text-[#0F234A] whitespace-nowrap transition-colors hover:bg-[#d8b783]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-[#E3C598]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-white/78 transition-colors hover:text-[#E3C598]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories Mirror */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-[#E3C598]">
              Material Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-white/75">
              {productCategories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-[#E3C598]"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#products"
                  className="font-medium text-[#E3C598] underline underline-offset-4 hover:text-white"
                >
                  View all 13 categories
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-[#E3C598]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/78">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C598]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all transition-colors hover:text-[#E3C598]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C598]" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C598]" aria-hidden="true" />
                <span>{siteConfig.contact.addressDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.company.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.company.domain} · {siteConfig.company.location}
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
