import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { listarProdutos } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import HeroCarousel from '../components/HeroCarousel';

const categoriasDestaque = [
  { nome: 'Anéis', slug: 'aneis', imagem: '/images/editorial/categoria-aneis.jpg' },
  { nome: 'Colares', slug: 'colares', imagem: '/images/editorial/categoria-colares.jpg' },
  { nome: 'Brincos', slug: 'brincos', imagem: '/images/editorial/categoria-brincos.jpg' },
  { nome: 'Pulseiras', slug: 'pulseiras', imagem: '/images/produtos/pulseira-riviera-lumiere.jpg' },
];

const imagensColecoes = {
  'Golden Romance': '/images/editorial/colecao-golden-romance.jpg',
  'Petal & Pearl': '/images/editorial/colecao-petal-pearl.jpg',
  'Minimal Muse': '/images/editorial/editorial-perolas-modelo.jpg',
  'Celestial Glow': '/images/editorial/conjunto-perolas-concha.jpg',
  Heritage: '/images/produtos/pulseira-heritage-masculina.jpg',
};

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [colecaoAtiva, setColecaoAtiva] = useState('Todas');
  const [busca, setBusca] = useState('');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    let ativo = true;
    listarProdutos()
      .then((dados) => {
        if (ativo) setProdutos(dados);
      })
      .catch(() => {
        if (ativo) {
          setErro('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.');
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const colecoes = [...new Set(produtos.map((p) => p.colecao))];
  const termo = busca.trim().toLowerCase();
  const produtosFiltrados = produtos.filter((p) => {
    const bateColecao = colecaoAtiva === 'Todas' || p.colecao === colecaoAtiva;
    const bateBusca =
      !termo ||
      p.nome.toLowerCase().includes(termo) ||
      p.colecao.toLowerCase().includes(termo) ||
      p.categoria.toLowerCase().includes(termo);
    return bateColecao && bateBusca;
  });

  return (
    <main>
      <HeroCarousel />

      <section className="faixa-beneficios">
        <div className="container faixa-grid">
          <div><strong>Ouro 18k</strong><span>Banho de alta durabilidade</span></div>
          <div><strong>Frete grátis</strong><span>Acima de R$ 299</span></div>
          <div><strong>6x sem juros</strong><span>No cartão de crédito</span></div>
          <div><strong>Embalagem presente</strong><span>Lacre e laço de cetim</span></div>
        </div>
      </section>

      <section className="container secao">
        <h2 className="titulo-secao">Compre por Categoria</h2>
        <div className="categorias-atalhos">
          {categoriasDestaque.map((cat) => (
            <Link key={cat.slug} to={`/categoria/${cat.slug}`} className="atalho-item">
              <div className="atalho-thumb">
                <img src={cat.imagem} alt={cat.nome} loading="lazy" />
              </div>
              <span>{cat.nome}</span>
            </Link>
          ))}
        </div>
      </section>

      {colecoes.length > 0 && (
        <section className="container secao">
          <h2 className="titulo-secao">Nossas Coleções</h2>
          <div className="colecoes-grid">
            {colecoes.map((col) => (
              <button
                key={col}
                type="button"
                className={`card-colecao ${colecaoAtiva === col ? 'ativo' : ''}`}
                onClick={() => {
                  setColecaoAtiva(colecaoAtiva === col ? 'Todas' : col);
                  document.getElementById('vitrine')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="card-colecao-img">
                  <img
                    src={imagensColecoes[col] || '/images/editorial/colecao-golden-romance.jpg'}
                    alt={`Coleção ${col}`}
                    loading="lazy"
                  />
                </div>
                <div className="card-colecao-texto">
                  <span>Coleção</span>
                  <h3>{col}</h3>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <section id="vitrine" className="container secao">
        <div className="vitrine-topo">
          <h2 className="titulo-secao">Destaques da Vitrine</h2>

          <div className="vitrine-busca">
            <Search size={16} className="vitrine-busca-icone" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, categoria ou coleção..."
              aria-label="Buscar joias na vitrine"
            />
          </div>

          {colecoes.length > 0 && (
            <div className="filtros-colecao">
              <button
                type="button"
                className={`filtro-pill ${colecaoAtiva === 'Todas' ? 'ativo' : ''}`}
                onClick={() => setColecaoAtiva('Todas')}
              >
                Todas
              </button>
              {colecoes.map((col) => (
                <button
                  key={col}
                  type="button"
                  className={`filtro-pill ${colecaoAtiva === col ? 'ativo' : ''}`}
                  onClick={() => setColecaoAtiva(col)}
                >
                  {col}
                </button>
              ))}
            </div>
          )}
        </div>

        {erro && <p className="alerta-erro">{erro}</p>}

        {carregando ? (
          <p className="vazio">Carregando peças da vitrine...</p>
        ) : produtosFiltrados.length === 0 ? (
          <p className="vazio">Nenhuma joia encontrada para os filtros selecionados.</p>
        ) : (
          <div className="grid-produtos">
            {produtosFiltrados.map((produto) => (
              <ProductCard
                key={produto.id}
                produto={produto}
                onVisualizar={setProdutoSelecionado}
              />
            ))}
          </div>
        )}
      </section>

      <section className="container secao">
        <h2 className="titulo-secao">Experiência KMRS</h2>
        <div className="editorial-grid">
          <article className="editorial-card editorial-destaque">
            <img
              src="/images/editorial/campanha-mediterraneo.jpg"
              alt="Campanha solar com colares e argolas em ouro"
              loading="lazy"
            />
            <div className="editorial-legenda">
              <span>Campanha Solar</span>
              <h3>Leveza para o dia a dia</h3>
            </div>
          </article>

          <article className="editorial-card">
            <img
              src="/images/editorial/campanha-celebracao.jpg"
              alt="Celebração com joias femininas e masculinas"
              loading="lazy"
            />
            <div className="editorial-legenda">
              <span>Momentos Especiais</span>
              <h3>Para brindar cada conquista</h3>
            </div>
          </article>

          <article className="editorial-card">
            <img
              src="/images/editorial/embalagem-presente.jpg"
              alt="Caixa de presente exclusiva com laço de cetim e lacre de cera"
              loading="lazy"
            />
            <div className="editorial-legenda">
              <span>Embalagem Exclusiva</span>
              <h3>Pronta para presentear</h3>
            </div>
          </article>
        </div>
      </section>

      <ProductModal
        produto={produtoSelecionado}
        onClose={() => setProdutoSelecionado(null)}
      />
    </main>
  );
}
