import { OfferSection } from './OfferSection';

const CHAS_COVER_IMG = '/assets/aistudio/03-chas1024_1.jpg';
const CHAS_RECIPES_IMG = '/assets/aistudio/03-chas1024_2.jpg';

const TEA_BENEFITS = [
  'Acalma a mente.',
  'Melhora a qualidade do sono.',
  'Diminui os níveis de colesterol no sangue.',
  'Ajuda a desintoxicar o organismo.',
  'Controla a pressão arterial.',
  'Reduz o risco de câncer.',
  'Reduz as chances de problemas cardiovasculares.',
  'Auxilia no processo de emagrecimento.',
] as const;

const FEATURED_TEAS = [
  {
    name: 'Chá Gelado de Erva Doce, Limão e Hortelã',
    ingredients: [
      '1 litro de água;',
      '3 colheres de sopa de erva doce;',
      'Suco de 1 limão;',
      'Folhas de hortelã.',
    ],
    preparation:
      'Ferva a água, então retire do fogo e acrescente a erva doce; tampe e deixe repousar por cerca de 10 minutos; em seguida, coe, adicione o suco de limão e a hortelã; deixe na geladeira e consuma durante o dia.',
  },
  {
    name: 'Chá Gelado de Salsinha com Limão Siciliano',
    ingredients: [
      '6 ramos de salsinha fresca lavada;',
      '1 litro de água;',
      'Suco de um limão siciliano;',
      'Rodelas de limão.',
    ],
    preparation:
      'Em primeiro lugar, ferva a água com a salsinha por cerca de 5 minutos; logo após, retire do fogo e deixe descansar por 15 minutos; coe, adicione o suco de limão e as rodelas.',
  },
] as const;

interface ChasPageProps {
  onNavigateHome: () => void;
}

export function ChasPage({ onNavigateHome }: ChasPageProps) {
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
            <span aria-current="page">Chás</span>
          </nav>

          <h1 className="chas-hero__title">
            CHÁS - DESAFIO 24 DIAS PARA SECAR
          </h1>
        </div>
      </section>

      <section className="chas-intro-section">
        <div className="container chas-content-container">
          <div className="chas-prose">
            <p>
              Vai um chazinho? Essa bebida extremamente versátil é adorada pela
              maioria das pessoas e vai muito bem em várias ocasiões. O que
              poucos conhecem, no entanto, são os inúmeros benefícios dos chás
              para a nossa saúde e acabam consumindo-os apenas pelo seu sabor.
            </p>
            <p>
              O costume de consumir chás é um dos mais antigos do mundo, e em
              praticamente toda a história é possível encontrar passagens em que
              a famosa bebida está presente. Civilizações antigas já conheciam
              algumas dessas vantagens para a saúde e os utilizavam em situações
              muito específicas para o tratamento de doenças e sintomas
              diversos.
            </p>
            <p>
              Porém, afinal, quais benefícios são esses? Como tomar essa bebida
              pode auxiliar na manutenção da sua saúde? Continue a leitura e
              saiba por que <strong>consumir chás</strong> com mais frequência
              pode ajudar na sua saúde e passe a incluí-los cada vez mais em sua
              rotina!
            </p>
          </div>

          <div className="chas-benefits-box">
            <h2 className="chas-benefits-box__title">
              Conheça os 8 principais benefícios do consumo de chás
            </h2>

            <ol className="chas-benefits-list">
              {TEA_BENEFITS.map((benefit, index) => (
                <li key={benefit} className="chas-benefits-list__item">
                  <span className="chas-benefits-list__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="sugestao-de-chas" className="chas-suggestions-section">
        <div className="container chas-content-container">
          <h2 className="chas-suggestions__title">SUGESTÃO DE CHÁS</h2>

          <div className="chas-gallery">
            <figure className="chas-gallery__figure">
              <img
                src={CHAS_COVER_IMG}
                alt="Capa de receitas de Chás do Desafio 24 Dias para Secar com xícara de vidro de chá natural"
                width={1024}
                height={726}
                className="chas-gallery__img"
              />
            </figure>

            <figure className="chas-gallery__figure">
              <img
                src={CHAS_RECIPES_IMG}
                alt="Receitas ilustradas de Chá Gelado de Erva Doce, Limão e Hortelã e Chá Gelado de Salsinha com Limão Siciliano"
                width={1024}
                height={726}
                className="chas-gallery__img"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="chas-recipes-grid">
            {FEATURED_TEAS.map((tea) => (
              <div key={tea.name} className="chas-recipe-card">
                <h3 className="chas-recipe-card__title">{tea.name}</h3>
                <p className="chas-recipe-card__label">Ingredientes:</p>
                <ul className="chas-recipe-card__ingredients">
                  {tea.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="chas-recipe-card__label">Modo de preparo:</p>
                <p className="chas-recipe-card__prep">{tea.preparation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfferSection heading="Para ter acesso completo ao Desafio, clique abaixo." />
    </article>
  );
}
