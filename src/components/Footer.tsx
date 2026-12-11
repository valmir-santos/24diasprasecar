const HOTMART_LEGAL_URL = 'https://hotmart.com/pt-br/legal';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-bar">
        <div className="container footer-bar__inner">
          <p className="footer-bar__copy">
            24 DIAS PARA SECAR © <time dateTime="2022">2022</time> - Todos os
            direitos reservados
          </p>
          <p className="footer-bar__contact">
            Contato:{' '}
            <a
              href="mailto:suporte@novasmidias.com.br"
              className="footer-bar__email"
            >
              suporte@novasmidias.com.br
            </a>
          </p>
        </div>
      </div>

      <div className="footer-legal">
        <div className="container footer-legal__inner">
          <p className="footer-legal__title">AVISO LEGAL</p>
          <p className="footer-legal__text">
            Esse produto é comercializado com apoio da Hotmart. A plataforma não
            faz controle editorial prévio dos produtos comercializados, nem
            avalia a tecnicidade e experiência daqueles que os produzem.
          </p>
          <p className="footer-legal__text">
            A existência de um produto e sua aquisição, por meio da plataforma,
            não podem ser consideradas como garantia de qualidade de conteúdo e
            resultado, em qualquer hipótese.
          </p>
          <p className="footer-legal__text">
            Ao adquiri-lo, o comprador declara estar ciente dessas informações.
            Os termos e políticas da Hotmart podem ser acessados{' '}
            <a
              href={HOTMART_LEGAL_URL}
              className="footer-legal__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              aqui
            </a>
            , antes mesmo da conclusão da compra. Os resultados podem variar de
            pessoa para pessoa. Os depoimentos exibidos são experiências
            individuais e não garantem os mesmos resultados. Consulte um
            profissional de saúde antes de iniciar qualquer programa alimentar.
          </p>
        </div>
      </div>
    </footer>
  );
}
