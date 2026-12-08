export default function About() {
  return (
    <main className="container secao">
      <section className="historia-grid">
        <div className="historia-texto">
          <h1>Nossa História</h1>
          <p>
            Nascemos do desejo de unir design minimalista, matérias-primas nobres e significado
            emocional em cada detalhe. Cada joia é desenhada em pequenos lotes para acompanhar
            suas conquistas diárias e atravessar gerações.
          </p>
        </div>
        <div className="historia-pilares">
          <div className="pilar">
            <h3>Origem Ética</h3>
            <p>Metais e gemas selecionados com rastreabilidade e responsabilidade.</p>
          </div>
          <div className="pilar">
            <h3>Acabamento Artesanal</h3>
            <p>Cravação manual e banho de ouro 18k de alta durabilidade.</p>
          </div>
          <div className="pilar">
            <h3>Feitas com Propósito</h3>
            <p>Embalagens exclusivas prontas para presentear quem você ama.</p>
          </div>
        </div>
      </section>
    </main>
  );
}