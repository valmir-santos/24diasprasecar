import { OfferSection } from './OfferSection';

const DOCES_COVER_IMG = '/assets/aistudio/05-doces_00001.jpg';
const DOCES_RECIPE_IMG = '/assets/aistudio/05-doces_00005.jpg';

const DOCES_BENEFITS = [
  {
    title: 'Redução da ingestão de açúcar',
    description:
      'Os doces fit são geralmente feitos com adoçantes naturais, como stevia, xilitol ou eritritol, o que reduz o teor de açúcar do alimento. Isso pode ajudar a reduzir o consumo excessivo de açúcar, que pode levar a problemas de saúde, como obesidade, diabetes e doenças cardíacas.',
  },
  {
    title: 'Maior saciedade',
    description:
      'Alguns doces fit são ricos em fibras, como aqueles feitos com farinha de aveia ou farelo de trigo, o que pode ajudar a aumentar a sensação de saciedade e evitar a vontade de comer em excesso.',
  },
  {
    title: 'Mais nutrientes',
    description:
      'Os doces fit podem incluir ingredientes mais nutritivos, como frutas, castanhas e sementes, o que pode fornecer mais vitaminas, minerais e antioxidantes para o corpo.',
  },
  {
    title: 'Melhora da saúde intestinal',
    description:
      'Muitos doces fit são feitos com ingredientes que promovem a saúde intestinal, como iogurte natural, kefir e probióticos. Esses ingredientes podem ajudar a melhorar a digestão e a absorção de nutrientes, além de fortalecer o sistema imunológico.',
  },
  {
    title: 'Opções mais saudáveis para quem tem restrições alimentares',
    description:
      'Muitas pessoas têm alergias alimentares, intolerâncias ou seguem dietas específicas, como a dieta vegana. Os doces fit podem ser uma opção mais saudável e segura para essas pessoas, pois são feitos com ingredientes que atendem a essas restrições.',
  },
] as const;

const CARROT_CAKE_INGREDIENTS = [
  'Ovo de galinha — 2 unidades',
  'Cenoura — 1 unidade média',
  'Farelo de aveia ou farinha de aveia — 3 colheres de sopa',
  'Azeite — 1 colher de sopa',
  'Fermento biológico — 1/2 colher de sobremesa',
  'Adoçante a gosto ou xilitol — 1 colher de sopa cheia',
] as const;

interface DocesFitPageProps {
  onNavigateHome: () => void;
}

export function DocesFitPage({ onNavigateHome }: DocesFitPageProps) {
  return (
    <article className="chas-page">
      <section className="chas-hero">
        <div className="container chas-hero__inner">
          <nav className="chas-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="chas-breadcrumb__link"
              onClick={(event) => {
                event.preventDefault();
                onNavigateHome();
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Doces FIT</span>
          </nav>

          <h1 className="chas-hero__title">
            DOCES FITNESS - DESAFIO 24 DIAS PARA SECAR
          </h1>
        </div>
      </section>

      <section className="chas-intro-section">
        <div className="container chas-content-container">
          <div className="chas-prose">
            <p className="doces-lead-quote">
              Que nunca faltem doces em sua vida, mas que eles sejam fitness.
            </p>
            <p>
              Os doces fit são aqueles que são preparados com ingredientes mais
              saudáveis e com menor teor de açúcar e gordura, em comparação aos
              doces convencionais. Ao consumir doces fit, você pode experimentar
              diversos benefícios para a saúde, como:
            </p>
          </div>

          <div className="chas-benefits-box">
            <h2 className="chas-benefits-box__title">
              5 benefícios de incluir doces fit na sua rotina
            </h2>

            <ol className="doces-benefits-list">
              {DOCES_BENEFITS.map((item, index) => (
                <li key={item.title} className="doces-benefits-list__item">
                  <span className="chas-benefits-list__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="doces-benefits-list__content">
                    <h3 className="doces-benefits-list__heading">
                      {item.title}
                    </h3>
                    <p className="doces-benefits-list__text">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="doces-moderation-note">
              No entanto, é importante lembrar que mesmo os doces fit devem ser
              consumidos com moderação, pois ainda contêm calorias e podem
              afetar o equilíbrio energético do corpo.
            </p>
          </div>
        </div>
      </section>

      <section id="sugestao-de-doces" className="chas-suggestions-section">
        <div className="container chas-content-container">
          <h2 className="chas-suggestions__title">
            SUGESTÃO DE DOCES PARA SEU LANCHE
          </h2>

          <div className="chas-gallery chas-gallery--portrait">
            <figure className="chas-gallery__figure">
              <img
                src={DOCES_COVER_IMG}
                alt="Capa do e-book Doces Fit do Desafio 24 Dias para Secar com muffins saudáveis e frutas vermelhas"
                className="chas-gallery__img"
              />
            </figure>

            <figure className="chas-gallery__figure">
              <img
                src={DOCES_RECIPE_IMG}
                alt="Receita ilustrada de Bolo de Cenoura Fit do Desafio 24 Dias para Secar"
                className="chas-gallery__img"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="chas-recipes-grid">
            <div className="chas-recipe-card">
              <h3 className="chas-recipe-card__title">Bolo de Cenoura Fit</h3>
              <p className="chas-recipe-card__label">Ingredientes:</p>
              <ul className="chas-recipe-card__ingredients">
                {CARROT_CAKE_INGREDIENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="chas-recipe-card__label">Modo de preparo:</p>
              <p className="chas-recipe-card__prep">
                Processe todos os ingredientes no liquidificador até virar uma
                massa homogênea, adicionando aos poucos; se começar a ficar
                muito dura a massa, vá pingando leite aos poucos. Coloque em
                forminhas para assar no forno a 180 graus por aproximadamente 20
                minutos. Se preferir, aqueça uma frigideira antiaderente com um
                fio de azeite, adicione a massa aos poucos e doure de ambos os
                lados.
              </p>
            </div>
          </div>
        </div>
      </section>

      <OfferSection heading="Para ter acesso completo ao Desafio, clique abaixo." />
    </article>
  );
}
