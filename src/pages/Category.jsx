import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { listarProdutosPorCategoria } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const titulosCategoria = {
  aneis: 'Anéis',
  colares: 'Colares',
  brincos: 'Brincos',
  pulseiras: 'Pulseiras',
};

export default function Category() {
  const { tipo } = useParams();
  const [estado, setEstado] = useState({ categoria: null, produtos: [], erro: '' });
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    let ativo = true;
    listarProdutosPorCategoria(tipo)
      .then((dados) => {
        if (ativo) setEstado({ categoria: tipo, produtos: dados, erro: '' });
      })
      .catch(() => {
        if (ativo) {
          setEstado({
            categoria: tipo,
            produtos: [],
            erro: 'Não foi possível carregar os produtos desta categoria. Verifique o servidor.',
          });
        }
      });
    return () => {
      ativo = false;
    };
  }, [tipo]);

  const carregando = estado.categoria !== tipo;
  const { produtos, erro } = estado;

  return (
    <main className="container secao">
      <h1 className="titulo-secao">{titulosCategoria[tipo] || 'Categoria'}</h1>
      {erro && <p className="alerta-erro">{erro}</p>}

      {carregando ? (
        <p className="vazio">Carregando joias...</p>
      ) : produtos.length === 0 ? (
        <p className="vazio">Nenhuma joia cadastrada nesta categoria ainda.</p>
      ) : (
        <div className="grid-produtos">
          {produtos.map((produto) => (
            <ProductCard
              key={produto.id}
              produto={produto}
              onVisualizar={setProdutoSelecionado}
            />
          ))}
        </div>
      )}

      <ProductModal
        produto={produtoSelecionado}
        onClose={() => setProdutoSelecionado(null)}
      />
    </main>
  );
}
