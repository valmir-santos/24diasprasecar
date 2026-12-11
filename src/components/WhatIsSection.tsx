import { useState } from 'react';

// Substitua pelas URLs reais do vídeo (YouTube/Vimeo embed) e da capa quando disponíveis
const VIDEO_EMBED_URL = '';
const VIDEO_THUMB_SRC = '';
const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';

const BENEFITS = [
  'Perca até 12cm de barriga em um mês',
  'Diminua o inchaço das pernas',
  'Redução de peso (de 5 a 10 quilos)',
  'Reduz as dores nas costas',
  'Melhora o diabetes e colesterol alto',
  'Tira a ansiedade de comer compulsivamente',
] as const;

export function WhatIsSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="o-que-e" className="what-is-section">
      <div className="container what-is-grid">
        <div className="what-is-copy">
          <h2>
            <span className="what-is-title__top">O que é o</span>
            <span className="what-is-title__main">
              Desafio 24 Dias Para Secar?
            </span>
          </h2>

          <p className="what-is-lead">
            O Desafio 24 Dias para Secar é um Programa de Reeducação Alimentar
            em kit com 5 e-books que ajuda a reduzir suas GORDURAS CORPORAIS em
            poucos dias.
          </p>

          <ul className="what-is-list">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="what-is-list__item">
                <svg
                  className="what-is-list__star"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
                </svg>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="what-is-media">
          <div className="video-card">
            {isPlaying && VIDEO_EMBED_URL ? (
              <iframe
                src={VIDEO_EMBED_URL}
                title="Vídeo de apresentação do Desafio 24 Dias Para Secar"
                className="video-card__iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : isPlaying ? (
              <div className="video-card__summary">
                <p className="video-summary__kicker">
                  Como funciona o programa em 3 passos
                </p>
                <ol className="video-summary__steps">
                  <li>
                    <strong>1. Cardápio diário simples:</strong> refeições com
                    ingredientes acessíveis que você já tem em casa.
                  </li>
                  <li>
                    <strong>2. Sucos detox e chás:</strong> combinações que
                    desincham e aceleram o metabolismo desde os primeiros dias.
                  </li>
                  <li>
                    <strong>3. Doces e salgados fit:</strong> receitas práticas
                    para vencer a ansiedade sem sair do plano.
                  </li>
                </ol>
                <div className="video-summary__actions">
                  <a
                    href={HOTMART_URL}
                    className="video-summary__cta"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    QUERO COMEÇAR OS 24 DIAS
                  </a>
                  <button
                    type="button"
                    className="video-summary__back"
                    onClick={() => setIsPlaying(false)}
                  >
                    Voltar para a capa
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="video-card__trigger"
                aria-label="Aperte o Play para assistir à apresentação do Desafio 24 Dias Para Secar"
                onClick={() => setIsPlaying(true)}
              >
                {VIDEO_THUMB_SRC ? (
                  <img
                    src={VIDEO_THUMB_SRC}
                    alt="Capa do vídeo de apresentação do Desafio 24 Dias Para Secar"
                    className="video-card__thumb"
                  />
                ) : (
                  <div className="video-card__poster" aria-hidden="true">
                    <div className="video-poster__header">
                      <div className="video-poster__wordmark">
                        <span className="video-poster__brand">Desafio</span>
                        <span className="video-poster__sub">
                          EMAGREÇA SEM PASSAR FOME
                        </span>
                      </div>
                      <div className="video-poster__seal">
                        <span className="video-poster__seal-num">24</span>
                        <span className="video-poster__seal-unit">DIAS</span>
                      </div>
                    </div>

                    <div className="video-poster__play-hint">
                      <svg
                        className="video-poster__arrow"
                        width="86"
                        height="64"
                        viewBox="0 0 96 72"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18 66C20 38 42 22 78 24"
                          stroke="#ffffff"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M62 11L82 24L64 38"
                          stroke="#ffffff"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="video-poster__cta-label">
                        Aperte o Play
                      </span>
                    </div>

                    <span className="video-poster__slot-note">
                      [SUBSTITUIR COM CAPA / VÍDEO]
                    </span>
                  </div>
                )}

                <span className="video-card__play-btn" aria-hidden="true">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="7 4 20 12 7 20 7 4" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
