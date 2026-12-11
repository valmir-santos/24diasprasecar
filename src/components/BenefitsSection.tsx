const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const BENEFITS_BG_SRC = '/assets/aistudio/banner-vantagens-1536x571_bc477270.jpg';

const PROGRAM_BENEFITS = [
  'Reeducação com Receitas;',
  'Aprenda a comer saudável;',
  'Receitas rápidas e práticas;',
  'Acelere o metabolismo;',
  'Desintoxique o organismo;',
  'Livre-se da gordura que te incomoda;',
  'Mais de 100 receitas para derreter as calorias todos os dias.',
] as const;

export function BenefitsSection() {
  return (
    <section id="beneficios" className="benefits-section">
      <div className="benefits-banner">
        <div className="container benefits-banner__inner">
          <p className="benefits-banner__title">
            <span className="benefits-banner__top">
              Gostou do que viu até aqui?
            </span>
            <span className="benefits-banner__highlight">
              Espera, que tem muito mais!
            </span>
          </p>
        </div>
      </div>

      <div className="benefits-body">
        <div className="benefits-bg" aria-hidden="true">
          <img
            src={BENEFITS_BG_SRC}
            alt=""
            className="benefits-bg__photo"
            loading="lazy"
          />
          <div className="benefits-bg__overlay" />
        </div>

        <div className="container benefits-container">
          <div className="benefits-copy">
            <h2>
              <span className="what-is-title__top">Benefícios do</span>
              <span className="what-is-title__main">
                Desafio 24 Dias Para Secar?
              </span>
            </h2>

            <ul className="what-is-list">
              {PROGRAM_BENEFITS.map((item) => (
                <li key={item} className="what-is-list__item">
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
                  <span>{item}</span>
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
      </div>
    </section>
  );
}
