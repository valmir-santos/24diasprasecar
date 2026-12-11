const HOTMART_URL = 'https://pay.hotmart.com/X77656553R';

const STEPS = [
  {
    number: '1',
    title: 'Clique no botão',
    description:
      'Clique em qualquer botão "QUERO O DESAFIO" para ir à página de pagamento seguro.',
  },
  {
    number: '2',
    title: 'Escolha o pagamento',
    description:
      'Pague por cartão de crédito, débito, boleto ou Pix com total segurança via Hotmart.',
  },
  {
    number: '3',
    title: 'Acesso imediato',
    description:
      'Após a confirmação, você recebe um e-mail com acesso imediato a todos os 5 e-books.',
  },
] as const;

export function HowToBuySection() {
  return (
    <section id="como-adquirir" className="how-to-buy-section">
      <div className="container how-to-buy-inner">
        <header className="how-to-buy-header">
          <h2>
            <span className="what-is-title__top">Como adquirir o</span>
            <span className="what-is-title__main">
              Desafio 24 Dias para Secar?
            </span>
          </h2>
          <p className="how-to-buy-lead">
            O processo de compra é simples e seguro — em 3 passos você já está
            com acesso a todos os 5 e-books.
          </p>
        </header>

        <ol className="how-to-buy-grid">
          {STEPS.map((step) => (
            <li key={step.number} className="how-to-buy-step">
              <span className="how-to-buy-step__num" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="how-to-buy-step__title">{step.title}</h3>
              <p className="how-to-buy-step__desc">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="how-to-buy-cta-wrap">
          <a
            href={HOTMART_URL}
            className="btn hero-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            COMEÇAR O DESAFIO AGORA
          </a>
        </div>
      </div>
    </section>
  );
}
