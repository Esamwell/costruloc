import React from 'react';
import './Hardware.css';

export default function HardwareStore({ onReveal }) {
  return (
    <div className="hw-store">
      <header className="hw-header">
        <div className="hw-topbar">
          <span>Central de Atendimento: (11) 4002-8922</span>
          <span>Frete Grátis acima de R$ 500*</span>
        </div>
        <nav className="hw-nav">
          <div className="hw-logo">
            <h1>CONSTRULOC</h1>
            <p>Sua Obra Sempre em Dia</p>
          </div>
          <div className="hw-search">
            <input type="text" placeholder="O que você procura para sua obra?" />
            <button>Buscar</button>
          </div>
        </nav>
        <div className="hw-categories">
          <span>Materiais Básicos</span>
          <span>Hidráulica</span>
          <span>Elétrica</span>
          <span>Ferramentas</span>
          <span>Acabamento</span>
        </div>
      </header>

      <main className="hw-main">
        <section className="hw-hero">
          <div className="hw-hero-content">
            <h2>Feirão de Acabamentos</h2>
            <p>Até 40% OFF em porcelanatos e tintas.</p>
            <button>Aproveitar Ofertas</button>
          </div>
        </section>

        <section className="hw-products">
          <h3>Mais Vendidos</h3>
          <div className="hw-grid">
            <div className="hw-product-card">
              <img src="https://images.unsplash.com/photo-1622473590773-f588134b6ce7?w=500&q=80" alt="Cimento" className="hw-real-img" />
              <h4>Cimento Todas as Obras 50kg Votorantim</h4>
              <p className="price">R$ 32,90</p>
              <button>Adicionar</button>
            </div>
            <div className="hw-product-card">
              <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80" alt="Argamassa" className="hw-real-img" />
              <h4>Argamassa ACIII 20kg Quartzolit</h4>
              <p className="price">R$ 45,50</p>
              <button>Adicionar</button>
            </div>
            <div className="hw-product-card">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80" alt="Tijolo" className="hw-real-img" />
              <h4>Milheiro Tijolo Baiano 8 Furos</h4>
              <p className="price">R$ 790,00</p>
              <button>Adicionar</button>
            </div>
            <div className="hw-product-card">
              <img src="https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=500&q=80" alt="Tinta" className="hw-real-img" />
              <h4>Tinta Acrílica Fosca Branca 18L Coral</h4>
              <p className="price">R$ 159,90</p>
              <button>Adicionar</button>
            </div>
          </div>
        </section>

        <section className="hw-brands">
          <h3>Marcas Parceiras</h3>
          <div className="hw-brands-grid">
            <div className="hw-brand-card">Votorantim</div>
            <div className="hw-brand-card">Coral</div>
            <div className="hw-brand-card">Suvinil</div>
            <div className="hw-brand-card">Tigre</div>
            <div className="hw-brand-card">Amanco</div>
            <div className="hw-brand-card">Quartzolit</div>
          </div>
        </section>

        <section className="hw-testimonials">
          <h3>O que dizem nossos clientes</h3>
          <div className="hw-test-grid">
            <div className="hw-test-card">
              <p>"Ótimo atendimento e entrega rápida. Recomendo muito!"</p>
              <span>- João Batista</span>
            </div>
            <div className="hw-test-card">
              <p>"Encontrei tudo que precisava para o acabamento da minha casa."</p>
              <span>- Maria Fernanda</span>
            </div>
            <div className="hw-test-card">
              <p>"Melhor preço da região e materiais de primeira linha."</p>
              <span>- Carlos Eduardo</span>
            </div>
          </div>
        </section>

        <section className="hw-newsletter">
          <div className="hw-news-content">
            <h3>Receba Dicas e Ofertas</h3>
            <p>Inscreva-se na nossa newsletter para receber promoções exclusivas para sua obra.</p>
            <div className="hw-news-form">
              <input type="email" placeholder="Seu melhor e-mail" />
              <button>Inscrever-se</button>
            </div>
          </div>
        </section>

        <section className="hw-special-access">
          <div className="hw-special-card">
            <h3>Área do Cliente</h3>
            <p>Acesse o painel do seu projeto especial para acompanhar o desenvolvimento.</p>
            <button className="hw-lorena-btn" onClick={onReveal}>Acessar Projeto: Lorena</button>
          </div>
        </section>
      </main>

      <footer className="hw-footer">
        <p>&copy; 2024 Construloc Materiais de Construção Ltda. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
