import { useCallback, useEffect, useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { ChasPage } from './components/ChasPage';
import { DocesFitPage } from './components/DocesFitPage';
import { FaqSection } from './components/FaqSection';
import { FlashOfferPopup } from './components/FlashOfferPopup';
import { Footer } from './components/Footer';
import { ForWhomSection } from './components/ForWhomSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import {
  CHAS_PATH,
  DOCES_PATH,
  Header,
  type PageRoute,
} from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowToBuySection } from './components/HowToBuySection';
import { OfferSection } from './components/OfferSection';
import { RecipesSection } from './components/RecipesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TimelineSection } from './components/TimelineSection';
import { WhatIsSection } from './components/WhatIsSection';
import { WhatYouGetSection } from './components/WhatYouGetSection';
import { WhatsappSection } from './components/WhatsappSection';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Desafio 24 Dias para Secar — Elimine 5 a 7kg em 24 Dias',
  chas: 'Receitas de Chás — Desafio 24 Dias pra Secar',
  'doces-fit': 'Receitas de Doces Fit — Desafio 24 Dias pra Secar',
};

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes('receitas-de-chas') || hash === '#chas') {
    return 'chas';
  }
  if (path.includes('receitas-de-doces-fit') || hash === '#doces-fit') {
    return 'doces-fit';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromLocation(),
  );

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, hash?: string) => {
    if (page === 'chas') {
      if (window.location.pathname !== CHAS_PATH) {
        window.history.pushState({}, '', CHAS_PATH);
      }
      setCurrentPage('chas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'doces-fit') {
      if (window.location.pathname !== DOCES_PATH) {
        window.history.pushState({}, '', DOCES_PATH);
      }
      setCurrentPage('doces-fit');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetUrl = hash && hash !== '#hero' ? `/${hash}` : '/';
    if (
      window.location.pathname !== '/' ||
      window.location.hash !== (hash ?? '')
    ) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPage('home');

    window.requestAnimationFrame(() => {
      if (hash && hash !== '#hero') {
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  return (
    <>
      <FlashOfferPopup />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'chas' ? (
          <ChasPage onNavigateHome={() => handleNavigate('home', '#hero')} />
        ) : currentPage === 'doces-fit' ? (
          <DocesFitPage
            onNavigateHome={() => handleNavigate('home', '#hero')}
          />
        ) : (
          <article>
            <HeroSection />
            <WhatIsSection />
            <RecipesSection />
            <ForWhomSection />
            <BenefitsSection />
            <TimelineSection />
            <WhatYouGetSection />
            <TestimonialsSection />
            <OfferSection />
            <HowToBuySection />
            <GuaranteeSection />
            <FaqSection />
          </article>
        )}
        <WhatsappSection />
      </main>
      <Footer />
    </>
  );
}
