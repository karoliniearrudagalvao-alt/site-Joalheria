import { X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function ProductModal({ produto, onClose }) {
  const { adicionarAoCarrinho } = useCart();

  if (!produto) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={produto.nome}>
      <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-fechar" onClick={onClose} aria-label="Fechar detalhes">
          <X size={20} />
        </button>

        <div className="modal-grid">
          <div className="modal-img-wrapper">
            <img src={produto.imagem} alt={produto.nome} />
          </div>

          <div className="modal-info">
            <span className="modal-colecao">{produto.colecao}</span>
            <h2>{produto.nome}</h2>
            <p className="modal-preco">
              R$ {Number(produto.preco).toFixed(2).replace('.', ',')}
            </p>
            <p className="modal-descricao">
              {produto.descricao || 'Joia com acabamento artesanal e banho de ouro 18k de alta durabilidade.'}
            </p>

            <div className="modal-acoes">
              <button
                type="button"
                className="btn-primario"
                onClick={() => {
                  adicionarAoCarrinho(produto);
                  onClose();
                }}
              >
                Adicionar à Sacola
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
