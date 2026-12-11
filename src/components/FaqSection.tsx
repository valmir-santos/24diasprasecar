import { useState } from 'react';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-recebimento',
    question: 'Como recebo as Receitas?',
    answer: 'Você receberá tudo por E-mail! 100% Online, sem pagar Frete!',
  },
  {
    id: 'faq-mensalidade',
    question: 'Tenho que pagar todos os meses para continuar participando?',
    answer:
      'Não. Você faz apenas um único pagamento e poderá participar pelo tempo que quiser sem cobranças adicionais.',
  },
  {
    id: 'faq-resultados',
    question: 'Em quanto tempo eu posso começar a ver resultados?',
    answer:
      'Isso varia de pessoa para pessoa. Mas os resultados vêm logo nos primeiros dias se você seguir o nosso passo a passo. Você vai perceber que suas roupas vão começar a ficar mais folgadas e você vai desinchar muito.',
  },
  {
    id: 'faq-tempo',
    question:
      'Meu dia é corrido e não tenho muito tempo. O projeto 24 Dias vai me ajudar?',
    answer:
      'Sim. Temos várias clientes que também trabalham o dia inteiro e ainda assim conseguem ter resultados excelentes.',
  },
  {
    id: 'faq-prazo',
    question:
      'A partir do momento que eu compro, em quanto tempo eu recebo o conteúdo?',
    answer:
      'Pagando por Cartão de Crédito ou PIX, receberá de imediato. Pagando por Boleto, assim que for compensado de 1 a 2 dias úteis, receberá no e-mail cadastrado.',
  },
  {
    id: 'faq-alimentos',
    question: 'Os alimentos do Desafio são fáceis de encontrar?',
    answer:
      'Sim! O Desafio 24 Dias foi pensado para usar somente alimentos que você já tem em casa ou encontra facilmente em qualquer mercado. Sem ingredientes exóticos ou caros — tudo simples e acessível.',
  },
  {
    id: 'faq-academia',
    question:
      'Preciso de academia ou equipamentos especiais para fazer o Desafio?',
    answer:
      'Não. O Desafio 24 Dias para Secar é 100% focado em alimentação. Não são necessários equipamentos, academia ou atividade física obrigatória. Exercícios potencializam os efeitos, mas não são exigidos.',
  },
  {
    id: 'faq-reembolso',
    question: 'E se eu não gostar, posso pedir reembolso?',
    answer:
      'Sim! Garantia incondicional de 7 dias. Basta enviar um e-mail para suporte@novasmidias.com.br dentro do prazo e devolvemos 100% do seu investimento — sem perguntas e sem burocracia.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-wrapper">
        <h2 className="faq-heading">Dúvidas frequentes</h2>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-btn`;

            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'is-open' : ''}`.trim()}
              >
                <h3 className="faq-item__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="faq-trigger__text">{item.question}</span>
                    <svg
                      className="faq-trigger__caret"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <polygon points="2,4 10,4 6,9" />
                    </svg>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p className="faq-panel__text">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
