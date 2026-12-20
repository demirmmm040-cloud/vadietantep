/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SignatureFlavors } from './components/SignatureFlavors';
import { MenuSection } from './components/MenuSection';
import { MenuPage } from './components/MenuPage';
import { GallerySection } from './components/GallerySection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DeliveryModal } from './components/DeliveryModal';

type AppView = 'home' | 'menu';

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    window.location.hash === '#/menu' ? 'menu' : 'home'
  );
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      if (window.location.hash === '#/menu') {
        setView('menu');
        window.scrollTo({ top: 0 });
      } else {
        setView('home');
      }
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const openMenuPage = () => {
    window.location.hash = '#/menu';
    setView('menu');
    window.scrollTo({ top: 0 });
  };

  const goHome = (sectionId?: string) => {
    if (sectionId) {
      window.location.hash = `#${sectionId}`;
      setView('home');
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.location.hash = '';
      setView('home');
      window.scrollTo({ top: 0 });
    }
  };

  if (view === 'menu') {
    return (
      <>
        <MenuPage
          onBackHome={goHome}
          onDeliveryClick={() => setDeliveryModalOpen(true)}
        />
        <DeliveryModal
          open={deliveryModalOpen}
          onClose={() => setDeliveryModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      <Header />
      <main>
        <Hero />
        <GallerySection />
        <AboutSection />
        <SignatureFlavors onOpenMenuPage={openMenuPage} />
        <MenuSection
          onDeliveryClick={() => setDeliveryModalOpen(true)}
          onOpenMenuPage={openMenuPage}
        />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection onDeliveryClick={() => setDeliveryModalOpen(true)} />
      </main>
      <Footer onOpenMenuPage={openMenuPage} />
      <DeliveryModal
        open={deliveryModalOpen}
        onClose={() => setDeliveryModalOpen(false)}
      />
    </div>
  );
}
