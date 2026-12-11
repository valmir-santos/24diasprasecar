const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const HERO_BG_SRC = '/assets/aistudio/banner-topo-1-1536x556_10026c90.jpg';

export function HeroSection() {
  return (
    <section id="hero" className="hero-banner">
      <div className="hero-bg" aria-hidden="true">
        <img
          src={HERO_BG_SRC}
          alt=""
          className="hero-bg__photo"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-bg__overlay" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Lockup do logotipo branco sobre o fundo rosa, fiel ao print */}
          <div className="hero-brand" aria-hidden="true">
            <div className="hero-brand__badge">
              <svg
                viewBox="0 0 80 80"
                width="78"
                height="78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="40" cy="40" r="39" fill="#e000cc" />
                {/* Garfo */}
                <path
                  d="M14 27h30c4 0 8-3 13-3h9v3h-9v2.5h9v3h-9V35h9v3h-9c-5 0-9-3-13-3H14v-8z"
                  fill="#ffffff"
                />
                {/* Ondas centrais */}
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
                {/* Faca */}
                <path
                  d="M12 58c8-3 22-4 36-3.5l16 .5v4.5H44c-9 0-21 1.5-32-1.5z"
                  fill="#ffffff"
                />
              </svg>
            </div>

            <div className="hero-brand__text">
              <span className="hero-brand__tagline">
                COMENDO DE TUDO CORRETAMENTE
              </span>
              <svg
                className="hero-brand__wave"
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
              <span className="hero-brand__title" data-text="24 DIAS PARA SECAR">
                24 DIAS PARA SECAR
              </span>
            </div>
          </div>

          <h1>
            ELIMINE DE 5 A 7KG EM 24 DIAS COM ALIMENTOS QUE VOCÊ TEM EM CASA SEM
            PASSAR FOME
          </h1>

          <p className="subtitle">
            Um passo a passo de 24 dias para transformar a sua vida para sempre,
            você não vai precisar fazer dietas malucas ou gastar dinheiro em
            cápsulas nunca mais!
          </p>

          <a
            href={HOTMART_URL}
            className="btn hero-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            SIM, QUERO O DESAFIO 24 DIAS
          </a>
        </div>
      </div>

      {/* Curva suave inferior com botão circular de rolagem fiel ao print */}
      <div className="hero-curve" aria-hidden="true">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,0 Q720,92 1440,0 L1440,70 L0,70 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <a
        href="#o-que-e"
        className="hero-scroll-btn"
        aria-label="Conhecer o que é o Desafio 24 Dias Para Secar"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
    </section>
  );
}
