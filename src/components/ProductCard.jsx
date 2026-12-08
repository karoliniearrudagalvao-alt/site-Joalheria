import { useCart } from '../contexts/CartContext';

export default function ProductCard({ produto }) {
  const { adicionarAoCarrinho } = useCart();

  return (
    <article className="card-produto">
      <div className="card-img-wrapper">
        <img src={produto.imagem} alt={produto.nome} />
        <span className="tag-colecao">{produto.colecao}</span>
      </div>
      <div className="card-info">
        <h3>{produto.nome}</h3>
        <p className="preco">R$ {Number(produto.preco).toFixed(2).replace('.', ',')}</p>
        <button className="btn-primario" onClick={() => adicionarAoCarrinho(produto)}>
          Adicionar à Sacola
        </button>
      </div>
    </article>
  );
}