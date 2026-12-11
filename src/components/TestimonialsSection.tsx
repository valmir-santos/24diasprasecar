import { useState } from 'react';

interface CommentReply {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
}

interface TestimonialComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  replies?: CommentReply[];
}

// Espaço reservado para as 2 imagens de resultados que serão enviadas na próxima mensagem
export const RESULT_GALLERY_IMAGES: Array<{ src: string; alt: string }> = [];

const COMMENTS: TestimonialComment[] = [
  {
    id: 'maria-clara',
    author: 'Maria Clara',
    avatar:
      '/assets/aistudio/170995001_1822287957934766_8539223916305972692_n_250512a3.jpg',
    text: 'Boa noite! primeiro quero agradecer a Juliana por ter me falado do desafio, quero falar que estou feliz com resultado foi maravilhoso indico qualquer um a participar pra min foi um aprendizado que vou leva comigo pra sempre.',
    time: '3 min',
  },
  {
    id: 'vanessa-rocha',
    author: 'Vanessa Rocha',
    avatar:
      '/assets/aistudio/148617184_3644972012285694_2330080826006667520_n_4d73ed57.jpg',
    text: 'Estou gostando bastante do Desafio, já conseguir eliminar 6kg em 2 semanas',
    time: '5 min',
    replies: [
      {
        id: 'erick-santos',
        author: 'Erick Santos Oliveira',
        avatar: '/assets/aistudio/images-150x150.bk_6ab6a5c8.jpg',
        text: 'Cara eu comprei meio sem acreditar muito que poderia funcionar esse desafio, porém em quase 4 semanas consegui eliminar 7kg, estou me sentindo super bem!',
        time: '7 min',
      },
      {
        id: 'vinicius-rocha',
        author: 'Vinicius Rocha',
        avatar: '/assets/aistudio/1-150x150.bk_7c600b8c.jpg',
        text: 'Vlww erick, tbm vou comprar, quero muito reeducar minha alimentação e ficar em forma novamente.',
        time: '11 min',
      },
    ],
  },
  {
    id: 'victor-cardoso',
    author: 'Victor Cardoso',
    avatar: '/assets/aistudio/images-1-150x150_98e9a13a.jpg',
    text: 'Eu comecei segunda feira, estou gostando bastante do desafio, alimentação fácil de fazer.',
    time: '15 min',
  },
  {
    id: 'juliana-moura',
    author: 'Juliana Moura',
    avatar:
      '/assets/aistudio/119156745_2037074966422591_2003026507387032244_n_2b1d3516.jpg',
    text: 'Eu estou gostando muito, não sei quando quilos já perdi, mas já estou sentindo minha barriga bem menor e estou próximo dos 20 dias do Desafio.',
    time: '22 min',
  },
  {
    id: 'carla-pereira',
    author: 'Carla Pereira',
    avatar:
      '/assets/aistudio/204876789_602107217859137_8717022561525071429_n_93bca6f2.jpg',
    text: 'O Desafio está me ajudando muito, já eliminei 2 kg em 5 dias',
    time: '25 min',
  },
  {
    id: 'luiza-silva',
    author: 'Luiza Silva Fernandes',
    avatar:
      '/assets/aistudio/rosto-humano-irreal-inteligencia-artificial-19022019142836522-150x150_f63e7cfd.jpeg',
    text: 'Olá, estou gostando muito do Desafio, eu eliminei 3kg nos 24 dias. Para mim foi ótimo porque eu tenho um metabolismo muito lento e nunca tinha conseguido reduzir peso mesmo com capsulas. Vou manter meu foco.',
    time: '37 min',
  },
  {
    id: 'juh-alves-1',
    author: 'Juh Alves',
    avatar:
      '/assets/aistudio/126872801_3540272126057748_4809945072368504723_n_f37769e6.jpg',
    text: 'Acabei de comprar, como que faz, demora pra chegar?',
    time: '39 min',
    replies: [
      {
        id: 'rodrigo-cardoso',
        author: 'Rodrigo Cardoso',
        avatar: '/assets/aistudio/images-3-150x150.bk_f6926be8.jpg',
        text: 'Não Juh, chega na mesma hora no seu e-mail confere lá',
        time: '43 min',
      },
      {
        id: 'juh-alves-2',
        author: 'Juh Alves',
        avatar:
          '/assets/aistudio/126872801_3540272126057748_4809945072368504723_n_f37769e6.jpg',
        text: 'Brigadão Rodrigo acabei de olhar, já tava lá to baixando, abraço',
        time: '47 min',
      },
    ],
  },
  {
    id: 'clara-garcia',
    author: 'Clara Garcia',
    avatar: '/assets/aistudio/download-6-1-1-150x150_bb08e3f4.jpg',
    text: 'Gostando bastante, em 18 dias consegui eliminar 5kg com receitas super deliciosas para fazer em casa.',
    time: '52 min',
  },
];

export function TestimonialsSection() {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="depoimentos" className="testimonials-section">
      <div className="container testimonials-wrapper">
        <header className="testimonials-header">
          <h2 className="testimonials-title">
            <span className="testimonials-title__top">Veja os resultados</span>
            <span className="testimonials-title__highlight">
              de quem já começou!
            </span>
          </h2>
          <p className="testimonials-subtitle">
            São pessoas <strong>comuns como você, que conseguiram resultados</strong>{' '}
            surpreendentes
          </p>
        </header>

        {RESULT_GALLERY_IMAGES.length > 0 && (
          <div id="resultados-galeria" className="results-gallery">
            {RESULT_GALLERY_IMAGES.map((img) => (
              <figure key={img.src} className="results-gallery__item">
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        )}

        <aside
          className="testimonials-board-wrap"
          aria-label="Depoimentos de quem já fez o Desafio 24 Dias"
        >
          <h3 className="testimonials-board-heading">
            <span className="testimonials-title__top">Quem já participou</span>
            <span className="testimonials-title__highlight">
              aprova o Desafio 24 Dias Para Secar!
            </span>
          </h3>

          <div className="fb-comments-card">
            <div className="fb-comments-card__header">14 comentários</div>

            <div className="fb-comments-list">
              {COMMENTS.map((comment) => (
                <div key={comment.id} className="fb-thread">
                  <article className="testimonial-card fb-comment">
                    <img
                      src={comment.avatar}
                      alt={`Foto de ${comment.author}`}
                      className="fb-comment__avatar"
                      width={52}
                      height={52}
                      loading="lazy"
                    />
                    <div className="fb-comment__body">
                      <h4 className="fb-comment__author">{comment.author}</h4>
                      <p className="fb-comment__text">{comment.text}</p>
                      <div className="fb-comment__actions">
                        <a href="#oferta" className="fb-action-link">
                          Responder
                        </a>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          className={`fb-action-btn ${
                            likedIds[comment.id] ? 'is-liked' : ''
                          }`.trim()}
                          aria-pressed={Boolean(likedIds[comment.id])}
                          onClick={() => toggleLike(comment.id)}
                        >
                          {likedIds[comment.id] ? 'Curtiu' : 'Curtir'}
                        </button>
                        <span aria-hidden="true">·</span>
                        <a href="#oferta" className="fb-action-link">
                          Seguir
                        </a>
                        <span aria-hidden="true">·</span>
                        <span className="fb-comment__time">{comment.time}</span>
                      </div>
                    </div>
                  </article>

                  {comment.replies && comment.replies.length > 0 && (
                    <div className="fb-replies">
                      {comment.replies.map((reply) => (
                        <article
                          key={reply.id}
                          className="testimonial-card fb-comment fb-comment--reply"
                        >
                          <img
                            src={reply.avatar}
                            alt={`Foto de ${reply.author}`}
                            className="fb-comment__avatar"
                            width={48}
                            height={48}
                            loading="lazy"
                          />
                          <div className="fb-comment__body">
                            <h4 className="fb-comment__author">
                              {reply.author}
                            </h4>
                            <p className="fb-comment__text">{reply.text}</p>
                            <div className="fb-comment__actions">
                              <a href="#oferta" className="fb-action-link">
                                Responder
                              </a>
                              <span aria-hidden="true">·</span>
                              <button
                                type="button"
                                className={`fb-action-btn ${
                                  likedIds[reply.id] ? 'is-liked' : ''
                                }`.trim()}
                                aria-pressed={Boolean(likedIds[reply.id])}
                                onClick={() => toggleLike(reply.id)}
                              >
                                {likedIds[reply.id] ? 'Curtiu' : 'Curtir'}
                              </button>
                              <span aria-hidden="true">·</span>
                              <a href="#oferta" className="fb-action-link">
                                Seguir
                              </a>
                              <span aria-hidden="true">·</span>
                              <span className="fb-comment__time">
                                {reply.time}
                              </span>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="fb-comments-card__footer">
              <span className="fb-badge-icon" aria-hidden="true">
                f
              </span>
              <span>Plugin Social do Facebook</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
