const WHATSAPP_URL =
  'https://wa.me/5511982590485?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20Desafio%2024%20Dias%20para%20Secar';

export function WhatsappSection() {
  return (
    <section id="contato" className="whatsapp-section">
      <div className="container whatsapp-inner">
        <h2 className="whatsapp-heading">
          <span className="what-is-title__top">Ainda com dúvidas?</span>
          <span className="what-is-title__main">Fale comigo no WhatsApp</span>
        </h2>

        <a
          href={WHATSAPP_URL}
          className="btn whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com o suporte do Desafio 24 Dias pelo WhatsApp"
        >
          <svg
            className="whatsapp-btn__icon"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4-.1.6l-.4.5c-.1.2-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.3 0 .5-.1l.5-.4c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.4.3-1.1.5-1.9.3-1.7-.4-3.7-2.2-4.5-4.1-.4-.9-.3-1.7.2-2.4z" />
          </svg>
          <span>Enviar mensagem</span>
        </a>
      </div>
    </section>
  );
}
