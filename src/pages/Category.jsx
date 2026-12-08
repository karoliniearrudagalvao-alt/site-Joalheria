import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { listarProdutosPorCategoria } from '../services/api';
import ProductCard from '../components/ProductCard';

const titulosCategoria = {
  aneis: 'Anéis',
  colares: 'Colares',
  brincos: 'Brincos',
  pulseiras: 'Pulseiras',
};

export default function Category() {
  const { tipo } = useParams();
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    listarProdutosPorCategoria(tipo).then((dados) => setProdutos(dados));
  }, [tipo]);

  return (
    <main className="container secao">
      <h1 className="titulo-secao">{titulosCategoria[tipo] || 'Categoria'}</h1>
      {produtos.length === 0 ? (
        <p className="vazio">Nenhuma joia cadastrada nesta categoria ainda.</p>
      ) : (
        <div className="grid-produtos">
          {produtos.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      )}
    </main>
  );
}