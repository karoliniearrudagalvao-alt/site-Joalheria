import { Eye } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function ProductCard({ produto, onVisualizar }) {
  const { adicionarAoCarrinho } = useCart();

  return (
    <article className="card-produto">
      <div
        className="card-img-wrapper"
        onClick={() => onVisualizar && onVisualizar(produto)}
        style={{ cursor: onVisualizar ? 'pointer' : 'default' }}
      >
        <img
          src={produto.imagem}
          alt={produto.nome}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/produtos/colar-ponto-de-luz.jpg';
          }}
        />
        <span className="tag-colecao">{produto.colecao}</span>
        {onVisualizar && (
          <button
            type="button"
            className="btn-quick-view"
            onClick={(e) => {
              e.stopPropagation();
              onVisualizar(produto);
            }}
            aria-label={`Ver detalhes de ${produto.nome}`}
          >
            <Eye size={15} />
            <span>Detalhes</span>
          </button>
        )}
      </div>
      <div className="card-info">
        <h3
          onClick={() => onVisualizar && onVisualizar(produto)}
          style={{ cursor: onVisualizar ? 'pointer' : 'default' }}
        >
          {produto.nome}
        </h3>
        <p className="preco">R$ {Number(produto.preco).toFixed(2).replace('.', ',')}</p>
        <button type="button" className="btn-primario" onClick={() => adicionarAoCarrinho(produto)}>
          Adicionar à Sacola
        </button>
      </div>
    </article>
  );
}
