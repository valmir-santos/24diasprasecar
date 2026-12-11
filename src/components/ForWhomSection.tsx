const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const FOR_WHOM_BG_SRC = '/assets/aistudio/banner-pra-quem-e_42512f32.jpg';

const TARGET_PROFILES = [
  'Excesso de gordura corporal, principalmente na barriga;',
  'Corpo flácido, sem definição estética;',
  'Baixa autoestima e sem qualidade de vida;',
  'Insatisfação pessoal, vergonha e frustração;',
  'Colesterol alto;',
  'Dores nas costas e articulações;',
  'Ansiedade e come compulsivamente;',
  'Dores nas pernas.',
] as const;

export function ForWhomSection() {
  return (
    <section id="pra-quem-e" className="for-whom-section">
      <div className="for-whom-bg" aria-hidden="true">
        <img
          src={FOR_WHOM_BG_SRC}
          alt=""
          className="for-whom-bg__photo"
          loading="lazy"
        />
        <div className="for-whom-bg__overlay" />
      </div>

      <div className="container for-whom-container">
        <div className="for-whom-copy">
          <h2>
            <span className="what-is-title__top">Pra quem é o</span>
            <span className="what-is-title__main">
              Desafio 24 Dias Para Secar?
            </span>
          </h2>

          <p className="for-whom-lead">
            O programa Desafio 24 Dias para Secar é recomendado para qualquer
            pessoa com o perfil abaixo:
          </p>

          <ul className="what-is-list">
            {TARGET_PROFILES.map((item) => (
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
    </section>
  );
}
