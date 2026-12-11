const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const RECIPES_BG_SRC = '/assets/aistudio/banner-receitas2_624c4510.jpg';

const LEFT_ITEMS = [
  {
    label: 'Doces Fit',
    src: '/assets/aistudio/doces-fit_a6dcbc69.jpg',
    alt: 'Brownies e doces fit saudáveis preparados com ingredientes simples',
  },
  {
    label: 'Sucos Detox',
    src: '/assets/aistudio/sucos_d72dea8b.jpg',
    alt: 'Copo de suco detox verde fresco com folhas e maçã',
  },
] as const;

const RIGHT_ITEMS = [
  {
    label: 'Salgados Fit',
    src: '/assets/aistudio/salgados_3e513708.jpg',
    alt: 'Coxinhas e salgados fit assados com massa saudável e frango desfiado',
    indented: false,
  },
  {
    label: 'Almoço e Janta',
    src: '/assets/aistudio/jantar_1f029bb8.jpg',
    alt: 'Prato colorido de almoço e janta saudável com frango grelhado e salada',
    indented: true,
  },
  {
    label: 'Receitas Fit',
    src: '/assets/aistudio/receitas-150x150_590055d6.jpg',
    alt: 'Marmita equilibrada de receitas fit com frango, folhas verdes, uvas e castanhas',
    indented: false,
  },
] as const;

export function RecipesSection() {
  return (
    <section id="conteudo" className="recipes-section">
      <div className="recipes-bg" aria-hidden="true">
        <img
          src={RECIPES_BG_SRC}
          alt=""
          className="recipes-bg__photo"
        />
        <div className="recipes-bg__overlay" />
      </div>

      <div className="container recipes-container">
        <header className="recipes-header">
          <h2>
            O programa tem como base, alimentos simples que você tem em casa
          </h2>
          <p className="recipes-subtitle">
            São dezenas de receitas deliciosas para você comer bem e ainda
            perder peso e melhorar sua saúde e autoestima
          </p>
        </header>

        <div className="recipes-stage">
          <ul
            className="recipes-col recipes-col--left"
            aria-label="Doces Fit e Sucos Detox"
          >
            {LEFT_ITEMS.map((item) => (
              <li key={item.label} className="recipe-item recipe-item--left">
                <span className="recipe-item__label">{item.label}</span>
                <span className="recipe-item__avatar">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={72}
                    height={72}
                    loading="lazy"
                  />
                </span>
              </li>
            ))}
          </ul>

          <div className="recipes-center-spacer" aria-hidden="true" />

          <ul
            className="recipes-col recipes-col--right"
            aria-label="Salgados Fit, Almoço e Janta e Receitas Fit"
          >
            {RIGHT_ITEMS.map((item) => (
              <li
                key={item.label}
                className={`recipe-item recipe-item--right ${
                  item.indented ? 'is-indented' : ''
                }`.trim()}
              >
                <span className="recipe-item__avatar">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={72}
                    height={72}
                    loading="lazy"
                  />
                </span>
                <span className="recipe-item__label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="recipes-cta-wrap">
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
    </section>
  );
}
