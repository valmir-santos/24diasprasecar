import { useCallback, useEffect, useRef, useState } from 'react';

const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const OPEN_DELAY_MS = 3000;
const INITIAL_SECONDS = 5 * 60;

function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, '0');
  const seconds = String(safeSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function FlashOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Abre o popup automaticamente após 3 segundos
  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setSecondsLeft(INITIAL_SECONDS);
      setIsOpen(true);
    }, OPEN_DELAY_MS);

    return () => window.clearTimeout(openTimer);
  }, []);

  // Countdown de 5 minutos enquanto o popup estiver aberto
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isOpen]);

  // Foco acessível e fechamento via tecla Escape
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closePopup]);

  return (
    <div
      id="popup-overlay"
      className={isOpen ? undefined : 'hidden'}
      role="dialog"
      aria-modal="true"
      aria-label="Oferta Relâmpago"
      aria-hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
    >
      <div id="popup-box">
        <button
          ref={closeButtonRef}
          id="popup-close"
          type="button"
          aria-label="Fechar oferta"
          onClick={closePopup}
        >
          ×
        </button>

        <span className="popup-badge">⚡ OFERTA RELÂMPAGO — 38% OFF</span>

        <p className="popup-title">
          Garanta o Desafio 24 Dias por um preço especial!
        </p>

        <p className="popup-price-old">De R$47,00</p>
        <p className="popup-price-new">R$29,00</p>
        <p className="popup-price-installment">ou 3x de R$9,67 no cartão</p>

        <p className="popup-timer">
          Oferta expira em{' '}
          <span id="popup-countdown">{formatCountdown(secondsLeft)}</span>
        </p>

        <a
          href={HOTMART_URL}
          className="popup-cta"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closePopup}
        >
          SIM, QUERO COM DESCONTO!
        </a>

        <p className="popup-secure">Pagamento 100% seguro via Hotmart</p>
      </div>
    </div>
  );
}
