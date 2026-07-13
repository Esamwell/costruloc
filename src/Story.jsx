import React from 'react';
import './Story.css';

const storyPoints = [
  {
    id: "match",
    shortTitle: "O Match",
    title: "Tudo começou com aquele match no Tinder...",
    text: "E pensar que um simples deslizar de dedos mudaria tudo.",
    img: "/story_1.png"
  },
  {
    id: "susto",
    shortTitle: "O Susto",
    title: "E de repente, você sumiu.",
    text: "Eu já estava aceitando que tinha sido bloqueado para sempre e que era o fim.",
    img: "/story_2.png"
  },
  {
    id: "retorno",
    shortTitle: "O Retorno",
    title: "Até que você apareceu 2 horas depois...",
    text: "E era só um bloqueio temporário do aplicativo! rs",
    img: "/story_4.png"
  },
  {
    id: "intuicao",
    shortTitle: "A Intuição",
    title: "Sendo muito sincero com você...",
    text: "Eu nem ia mais mandar mensagem. Achei que não ia dar em nada.",
    img: "/story_5.png"
  },
  {
    id: "voz",
    shortTitle: "A Voz",
    title: "Mas algo inexplicável falou mais alto dentro de mim.",
    text: "Uma intuição forte mandou eu tentar de novo e te responder.",
    img: "/story_3.png"
  },
  {
    id: "construindo",
    shortTitle: "Construindo",
    title: "Ainda bem que eu ouvi aquela voz.",
    text: "Nós estamos no início de um relacionamento. Estamos nos conhecendo e nos construindo juntos. E eu espero, do fundo do coração, que a gente possa construir algo muito bacana e duradouro.",
    img: "/story_6.png"
  },
  {
    id: "promessa",
    shortTitle: "A Promessa",
    title: "Tudo para melhorar por você.",
    text: "Eu compreendo que eu não sou perfeito e que posso ter diversas falhas. Mas quero que saiba que tudo o que eu puder fazer para melhorar, para o bem do nosso relacionamento e para a sua felicidade, eu farei.",
    img: "/story_7.png"
  }
];

export default function Story() {
  return (
    <div className="starlight-wrapper">
      <main className="starlight-main">
        <aside className="starlight-aside">
          <div className="starlight-title-container">
            <h1 className="starlight-main-title">Carta Aberta</h1>
            <p className="starlight-subtitle">Para a Princesa Lorena</p>
          </div>
          <div className="sections">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
              <path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/>
            </svg>
            
            {storyPoints.map((point) => (
              <a key={point.id} href={`#${point.id}`}>{point.shortTitle}</a>
            ))}
          </div>
        </aside>

        <section className="starlight-section">
          {storyPoints.map((point, idx) => (
            <React.Fragment key={point.id}>
              <article id={point.id} className="featured">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                  <path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/>
                </svg>
                
                <div className="question story-question">
                  <div className="pixel-container">
                    <img src={point.img} alt="Ilustração" />
                  </div>
                  <h2 className="starlight-h2">{point.title}</h2>
                </div>
                
                <div className="answer">
                  <p>{point.text}</p>
                </div>
              </article>
              {idx < storyPoints.length - 1 && <hr className="starlight-hr" />}
            </React.Fragment>
          ))}

          <article id="final" className="final-article">
             <div className="answer final-answer">
                <blockquote>
                  "Em tão pouco tempo, eu me senti tão acolhido, abraçado e feliz com você. É algo que eu nem sei explicar direito.<br/><br/>
                  Se isso não é amor... eu não sei o que é."
                </blockquote>
             </div>
          </article>
        </section>
      </main>
    </div>
  );
}
