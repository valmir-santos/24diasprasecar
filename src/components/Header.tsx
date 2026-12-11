import { useEffect, useState } from 'react';

const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const LOGO_SRC = '/assets/aistudio/logo_24diasparasecar-aalogo-300x72_69d8ff63.jpg';
export const CHAS_PATH = '/receitas-de-chas-desafio-24-dias-pra-secar/';
export const DOCES_PATH = '/receitas-de-doces-fit-desafio-24-dias-pra-secar/';

export type PageRoute = 'home' | 'chas' | 'doces-fit';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', route: 'home' as PageRoute },
  { label: 'Iniciando o Desafio', href: '#o-que-e', route: 'home' as PageRoute },
  { label: 'Detox', href: '#conteudo', route: 'home' as PageRoute },
  { label: 'Chás', href: CHAS_PATH, route: 'chas' as PageRoute },
  { label: 'Doces FIT', href: DOCES_PATH, route: 'doces-fit' as PageRoute },
] as const;

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string>(
    currentPage === 'chas'
      ? 'Chás'
      : currentPage === 'doces-fit'
        ? 'Doces FIT'
        : 'Home',
  );

  useEffect(() => {
    setActiveLabel((prev) => {
      if (currentPage === 'chas') {
        return 'Chás';
      }
      if (currentPage === 'doces-fit') {
        return 'Doces FIT';
      }
      return prev === 'Chás' || prev === 'Doces FIT' ? 'Home' : prev;
    });
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    route: PageRoute,
    href: string,
  ) => {
    event.preventDefault();
    setActiveLabel(label);
    setMenuOpen(false);
    onNavigate(route, route === 'home' ? href : undefined);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="/"
          className="site-logo"
          onClick={(event) => handleNavClick(event, 'Home', 'home', '#hero')}
        >
          <img
            src={LOGO_SRC}
            alt="24 Dias Para Secar — Comendo de Tudo Corretamente"
            className="site-logo__img"
            width={220}
            height={53}
          />
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={
            menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
          }
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        <nav
          id="main-nav"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`.trim()}
          aria-label="Navegação principal"
        >
          <div className="site-nav__links">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage !== 'home'
                  ? item.route === currentPage
                  : activeLabel === item.label;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={
                    isActive ? 'site-nav__link is-active' : 'site-nav__link'
                  }
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) =>
                    handleNavClick(event, item.label, item.route, item.href)
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <a
            href={HOTMART_URL}
            className="nav-cta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            COMPRAR O DESAFIO
          </a>
        </nav>
      </div>
    </header>
  );
}
