import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ManagingDirector } from './components/ManagingDirector';
import { Products } from './components/Products';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseUs } from './components/WhyChooseUs';
import { siteConfig } from './config/siteConfig';
import type { ProductGroup } from './data/products';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProductGroup, setSelectedProductGroup] =
    useState<ProductGroup>('all');

  useEffect(() => {
    const sectionIds = siteConfig.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      let current = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= scrollPosition) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#202A38]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#0F234A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Header activeSection={activeSection} />

        <main id="main-content">
          <Hero onSelectProductGroup={setSelectedProductGroup} />
          <About />
          <Products
            selectedGroup={selectedProductGroup}
            onSelectGroup={setSelectedProductGroup}
          />
          <WhyChooseUs />
          <ManagingDirector />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
