const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';
const TIMELINE_BG_SRC = '/assets/aistudio/timeline3-1536x835_c8c49847.jpg';

const TIMELINE_STEPS = [
  { text: 'Recobrar a sua autoestima', side: 'left' },
  { text: 'Ter o apoio e a motivação', side: 'right' },
  { text: 'Conseguir resultados rápidos', side: 'left' },
  { text: 'Aprender por onde começar o desafio', side: 'right' },
  { text: 'Perder a barriga que tanto te incomoda', side: 'left' },
  {
    text: 'Usar a roupa que você quiser e não aquela que cabe',
    side: 'right',
  },
  {
    text: 'Voltar a usar biquíni sem ter vergonha do seu corpo',
    side: 'left',
  },
  {
    text: 'Ver que é possível emagrecer mesmo sem remédios',
    side: 'right',
  },
] as const;

export function TimelineSection() {
  return (
    <section id="jornada" className="timeline-section">
      <div className="container timeline-wrapper">
        <h2 className="timeline-heading">
          Uma verdadeira mudança de vida
          <br />
          em Apenas 24 Dias
        </h2>

        <div className="timeline-card">
          <div className="timeline-card__bg" aria-hidden="true">
            <img
              src={TIMELINE_BG_SRC}
              alt=""
              className="timeline-card__photo"
              loading="lazy"
            />
            <div className="timeline-card__mobile-scrim" />
          </div>

          <div className="timeline-card__content">
            <p className="timeline-card__lead">Durante os 24 Dias você vai:</p>

            <ol className="timeline-list">
              {TIMELINE_STEPS.map((step) => (
                <li
                  key={step.text}
                  className={`timeline-item timeline-item--${step.side}`}
                >
                  <div className="timeline-item__left">
                    {step.side === 'left' && (
                      <span className="timeline-item__text">{step.text}</span>
                    )}
                  </div>

                  <div className="timeline-item__center" aria-hidden="true">
                    <svg
                      className="timeline-item__star"
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.2l2.95 6 6.6.96-4.78 4.65 1.13 6.58L12 17.28l-5.9 3.11 1.13-6.58-4.78-4.65 6.6-.96L12 2.2z" />
                    </svg>
                  </div>

                  <div className="timeline-item__right">
                    {step.side === 'right' && (
                      <span className="timeline-item__text">{step.text}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="timeline-cta-wrap">
          <a
            href={HOTMART_URL}
            className="btn timeline-cta"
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
