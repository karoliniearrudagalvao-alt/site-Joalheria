import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
  const { itens, alterarQuantidade, removerDoCarrinho, limparCarrinho, valorTotal } = useCart();

  function finalizarPedido() {
    toast.success('Pedido finalizado com sucesso! Obrigado pela preferência.');
    limparCarrinho();
  }

  if (itens.length === 0) {
    return (
      <main className="container secao centro carrinho-vazio">
        <h2>Sua sacola está vazia</h2>
        <p>Explore nossas coleções e escolha suas peças favoritas.</p>
        <Link to="/" className="btn-primario">Ver Vitrine</Link>
      </main>
    );
  }

  return (
    <main className="container secao">
      <h1 className="titulo-secao">Sua Sacola</h1>
      <div className="carrinho-lista">
        {itens.map((item) => (
          <div key={item.id} className="carrinho-item">
            <img
              src={item.imagem}
              alt={item.nome}
              onError={(e) => {
                e.currentTarget.src = '/images/produtos/colar-ponto-de-luz.jpg';
              }}
            />
            <div className="carrinho-info">
              <h3>{item.nome}</h3>
              <p>R$ {Number(item.preco).toFixed(2).replace('.', ',')}</p>
            </div>
            <div className="carrinho-qtd">
              <button
                type="button"
                onClick={() => alterarQuantidade(item.id, -1)}
                aria-label={`Diminuir quantidade de ${item.nome}`}
              >
                <Minus size={14} />
              </button>
              <span>{item.quantidade}</span>
              <button
                type="button"
                onClick={() => alterarQuantidade(item.id, 1)}
                aria-label={`Aumentar quantidade de ${item.nome}`}
              >
                <Plus size={14} />
              </button>
            </div>
            <button
              type="button"
              className="btn-excluir-texto"
              onClick={() => removerDoCarrinho(item.id)}
            >
              <Trash2 size={15} />
              <span>Remover</span>
            </button>
          </div>
        ))}
      </div>

      <div className="carrinho-resumo">
        <h3>Total: R$ {valorTotal.toFixed(2).replace('.', ',')}</h3>
        <button type="button" className="btn-primario" onClick={finalizarPedido}>
          Finalizar Compra
        </button>
      </div>
    </main>
  );
}
