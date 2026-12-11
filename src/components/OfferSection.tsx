const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';

interface OfferSectionProps {
  heading?: string;
}

export function OfferSection({
  heading = 'Sua oportunidade vai acabar dentro de poucos minutos!',
}: OfferSectionProps) {
  return (
    <section id="oferta" className="offer-section">
      <div className="offer-band-top" aria-hidden="true" />
      <div className="offer-band-bottom" aria-hidden="true" />

      <div className="container offer-container">
        <div className="offer-card">
          {/* Lockup branco do logotipo fiel ao print */}
          <div className="offer-brand" aria-hidden="true">
            <div className="offer-brand__badge">
              <svg
                viewBox="0 0 80 80"
                width="64"
                height="64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="40" cy="40" r="39" fill="#e000cc" />
                <path
                  d="M14 27h30c4 0 8-3 13-3h9v3h-9v2.5h9v3h-9V35h9v3h-9c-5 0-9-3-13-3H14v-8z"
                  fill="#ffffff"
                />
                <path
                  d="M4 44c14-6 26 2 39 5s24 1 34-5"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <path
                  d="M4 49c16-5 28 3 41 5s21-1 31-6"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M12 58c8-3 22-4 36-3.5l16 .5v4.5H44c-9 0-21 1.5-32-1.5z"
                  fill="#ffffff"
                />
              </svg>
            </div>

            <div className="offer-brand__text">
              <span className="offer-brand__tagline">
                COMENDO DE TUDO CORRETAMENTE
              </span>
              <svg
                className="offer-brand__wave"
                viewBox="0 0 180 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 5C42 1 60 12 94 11C128 10 148 2 174 7"
                  stroke="#e000cc"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <span
                className="offer-brand__title"
                data-text="24 DIAS PARA SECAR"
              >
                24 DIAS PARA SECAR
              </span>
            </div>
          </div>

          <h2 className="offer-card__title">{heading}</h2>

          <p className="offer-card__subtitle">
            Aproveite o valor promocional e adquira o método que vai mudar sua
            vida e a sua saúde!
          </p>

          <div
            className="offer-pricing"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <p className="offer-pricing__from">
              De <s>R$97,00</s> por apenas
            </p>
            <p className="offer-pricing__installments">6x de R$7,83</p>
            <p className="offer-pricing__cash">
              ou{' '}
              <span itemProp="price" content="47.00">
                R$47,00
              </span>{' '}
              a vista
            </p>
            <meta itemProp="priceCurrency" content="BRL" />
            <link itemProp="availability" href="https://schema.org/InStock" />
          </div>

          <a
            href={HOTMART_URL}
            className="btn hero-cta offer-card__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            SIM, QUERO O DESAFIO 24 DIAS
          </a>

          <ul className="offer-trust" aria-label="Garantias de compra">
            <li className="offer-trust__item">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>
                Compra
                <br />
                Segura
              </span>
            </li>
            <li className="offer-trust__item">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
              <span>
                Satisfação
                <br />
                Garantida
              </span>
            </li>
            <li className="offer-trust__item">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>
                Privacidade
                <br />
                Protegida
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
