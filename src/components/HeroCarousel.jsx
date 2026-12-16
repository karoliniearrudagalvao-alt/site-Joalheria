import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    imagem: '/images/editorial/editorial-perolas-modelo.jpg',
    posicao: 'center 30%',
    tag: 'Coleção Petal & Pearl',
    titulo: 'Pérolas que contam histórias',
    texto: 'Pérolas cultivadas e ouro 18k em peças delicadas para todos os momentos.',
    link: '/categoria/colares',
    cta: 'Ver colares',
  },
  {
    imagem: '/images/editorial/campanha-mediterraneo.jpg',
    posicao: 'center 35%',
    tag: 'Campanha Solar',
    titulo: 'Leveza para o dia a dia',
    texto: 'Colares finos, argolas e anéis para compor o seu estilo com personalidade.',
    link: '/categoria/brincos',
    cta: 'Ver brincos',
  },
  {
    imagem: '/images/editorial/hero-atelier.jpg',
    posicao: 'center 25%',
    tag: 'Alta Joalheria Contemporânea',
    titulo: 'Feitas para serem eternizadas',
    texto: 'Joias atemporais com lapidação precisa e acabamento artesanal.',
    link: '/categoria/aneis',
    cta: 'Ver anéis',
  },
  {
    imagem: '/images/editorial/boutique-joalheria.jpg',
    posicao: 'center center',
    tag: 'Nosso Atelier',
    titulo: 'Uma experiência feita à mão',
    texto: 'Conheça a história e o cuidado por trás de cada peça KMRS.',
    link: '/historia',
    cta: 'Nossa história',
  },
];

const INTERVALO = 6000;

export default function HeroCarousel() {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const proximo = useCallback(() => setAtual((i) => (i + 1) % slides.length), []);
  const anterior = useCallback(
    () => setAtual((i) => (i - 1 + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pausado || reduzir) return undefined;
    const id = setInterval(proximo, INTERVALO);
    return () => clearInterval(id);
  }, [pausado, proximo]);

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') proximo();
    if (e.key === 'ArrowLeft') anterior();
  }

  return (
    <section
      className="carrossel"
      aria-roledescription="carrossel"
      aria-label="Destaques da Joalheria KMRS"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onKeyDown={handleKeyDown}
    >
      <div className="carrossel-faixa">
        {slides.map((s, i) => (
          <div
            key={s.titulo}
            className={`carrossel-slide ${i === atual ? 'ativo' : ''}`}
            aria-hidden={i !== atual}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}`}
          >
            <img
              src={s.imagem}
              alt=""
              style={{ objectPosition: s.posicao }}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div className="carrossel-veu" />
            <div className="carrossel-texto container">
              <span className="carrossel-tag">{s.tag}</span>
              <h1>{s.titulo}</h1>
              <p>{s.texto}</p>
              <Link to={s.link} className="btn-claro" tabIndex={i === atual ? 0 : -1}>
                {s.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="carrossel-seta esq" onClick={anterior} aria-label="Slide anterior">
        <ChevronLeft size={22} />
      </button>
      <button type="button" className="carrossel-seta dir" onClick={proximo} aria-label="Próximo slide">
        <ChevronRight size={22} />
      </button>

      <div className="carrossel-pontos">
        {slides.map((s, i) => (
          <button
            key={s.titulo}
            type="button"
            className={i === atual ? 'ativo' : ''}
            onClick={() => setAtual(i)}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === atual}
          />
        ))}
      </div>
    </section>
  );
}
