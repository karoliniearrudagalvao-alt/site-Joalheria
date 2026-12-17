export default function About() {
  return (
    <main className="container secao">
      <section className="historia-grid">
        <div className="historia-texto">
          <span className="hero-tag">Nosso Atelier</span>
          <h1>Nossa História</h1>
          <p>
            Nascemos do desejo de unir design minimalista, matérias-primas nobres e significado
            emocional em cada detalhe. Cada joia é desenhada em pequenos lotes para acompanhar
            suas conquistas diárias e atravessar gerações.
          </p>
        </div>

        <div className="historia-foto-principal">
          <img
            src="/images/editorial/boutique-joalheria.jpg"
            alt="Boutique Joalheria KMRS com vitrines iluminadas"
          />
        </div>
      </section>

      <section className="historia-pilares-grid">
        <article className="pilar-card">
          <div className="pilar-img">
            <img
              src="/images/editorial/conjunto-perolas-concha.jpg"
              alt="Pérolas cultivadas sobre pedra natural"
              loading="lazy"
            />
          </div>
          <div className="pilar-conteudo">
            <h3>Origem Ética</h3>
            <p>Metais, pérolas e gemas selecionados com rastreabilidade e responsabilidade.</p>
          </div>
        </article>

        <article className="pilar-card">
          <div className="pilar-img">
            <img
              src="/images/editorial/ourives-artesanal.jpg"
              alt="Ourives realizando cravação manual na bancada"
              loading="lazy"
            />
          </div>
          <div className="pilar-conteudo">
            <h3>Acabamento Artesanal</h3>
            <p>Cravação manual de precisão e banho de ouro 18k de alta durabilidade.</p>
          </div>
        </article>

        <article className="pilar-card">
          <div className="pilar-img">
            <img
              src="/images/editorial/embalagem-presente.jpg"
              alt="Embalagem de presente KMRS com laço de cetim e lacre de cera"
              loading="lazy"
            />
          </div>
          <div className="pilar-conteudo">
            <h3>Feitas com Propósito</h3>
            <p>Embalagens exclusivas com lacre artesanal, prontas para presentear quem você ama.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
