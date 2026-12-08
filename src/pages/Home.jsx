import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarProdutos } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
    // useState: armazena os dados dinâmicos que provocam re-renderização na tela
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    listarProdutos()
      .then((dados) => setProdutos(dados))
      .catch(() => setErro('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.'));
  }, []);

  const colecoes = [...new Set(produtos.map((p) => p.colecao))];

  return (
    <main>
      <section className="hero">
        <div className="hero-conteudo">
          <h1>Feitas para Serem Eternizadas</h1>
          <p>Joias atemporais criadas para celebrar os momentos mais especiais da sua história.</p>
          <Link to="/categoria/colares" className="btn-primario">Explorar Coleção</Link>
        </div>
      </section>

      <section className="container secao">
        <h2 className="titulo-secao">Compre por Categoria</h2>
        <div className="categorias-atalhos">
          <Link to="/categoria/aneis" className="atalho-item">Anéis</Link>
          <Link to="/categoria/colares" className="atalho-item">Colares</Link>
          <Link to="/categoria/brincos" className="atalho-item">Brincos</Link>
          <Link to="/categoria/pulseiras" className="atalho-item">Pulseiras</Link>
        </div>
      </section>

      <section className="container secao">
        <h2 className="titulo-secao">Nossas Coleções</h2>
        <div className="colecoes-grid">
          {colecoes.map((col) => (
            <div key={col} className="card-colecao">
              <span>Coleção</span>
              <h3>{col}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="container secao">
        <h2 className="titulo-secao">Destaques da Vitrine</h2>
        {erro && <p className="alerta-erro">{erro}</p>}
        <div className="grid-produtos">
          {produtos.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      </section>
    </main>
  );
}