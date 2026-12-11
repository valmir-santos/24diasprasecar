const GUARANTEE_SEAL_SRC = '/assets/aistudio/garantia_85a89021.png';

export function GuaranteeSection() {
  return (
    <section id="garantia" className="guarantee-section">
      <div className="container guarantee-inner">
        <div className="guarantee-seal-wrap">
          <img
            src={GUARANTEE_SEAL_SRC}
            alt="Selo de Garantia de Satisfação incondicional de 7 dias"
            className="guarantee-seal"
            width={220}
            height={220}
            loading="lazy"
          />
        </div>

        <div className="guarantee-copy">
          <h2>
            <span className="what-is-title__top">Garantia incondicional</span>
            <span className="what-is-title__main">
              de 7 dias sem burocracia
            </span>
          </h2>

          <p className="guarantee-text">
            Se por algum motivo desistir da compra, você poderá dentro do prazo
            de 7 dias, solicitar o estorno de 100% do valor investido, sem
            burocracia ou letrinhas miúdas.
          </p>

          <p className="guarantee-support">
            Suporte para reembolso ou dúvidas:{' '}
            <a
              href="mailto:suporte@novasmidias.com.br"
              className="guarantee-support__link"
            >
              suporte@novasmidias.com.br
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
