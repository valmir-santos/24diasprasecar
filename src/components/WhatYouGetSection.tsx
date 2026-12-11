const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const BOX_3D_SRC = '/assets/aistudio/Caixa-3D-Desafio-24-Dias400px_47ae2f6d.png';

const INCLUDED_EBOOKS = [
  'Desafio Secar em 24 dias',
  'Receitas Fit - Almoço e Jantar',
  'Doces Fit',
  'Salgados Fit',
  'Sucos Detox',
] as const;

export function WhatYouGetSection() {
  return (
    <section id="o-que-recebe" className="deliverables-section">
      <div className="container deliverables-grid">
        <div className="deliverables-media">
          <img
            src={BOX_3D_SRC}
            alt="Caixa 3D do kit completo com os 5 e-books do Desafio 24 Dias para Secar"
            className="deliverables-box"
            width={400}
            height={525}
            loading="lazy"
          />
        </div>

        <div className="deliverables-copy">
          <h2>
            <span className="what-is-title__top">O que você vai receber</span>
            <span className="what-is-title__main">adquirindo o Programa?</span>
          </h2>

          <p className="deliverables-lead">
            Você receberá 5 e-books incríveis
          </p>

          <ul className="deliverables-list">
            {INCLUDED_EBOOKS.map((ebook) => (
              <li key={ebook} className="deliverables-list__item">
                <svg
                  className="deliverables-list__star"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
                </svg>
                <span>{ebook}</span>
              </li>
            ))}
          </ul>

          <div className="for-whom-cta-wrap">
            <a
              href={HOTMART_URL}
              className="btn hero-cta for-whom-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              SIM, QUERO O DESAFIO 24 DIAS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
