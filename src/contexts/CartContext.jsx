import { createContext, useContext } from 'react';
import { toast } from 'react-toastify';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * CONTEXTO DO CARRINHO (useContext + localStorage)
 * Permite que qualquer componente (ProductCard, Header, Cart) leia ou altere
 * os itens da sacola sem precisar passar props manualmente de pai para filho.
 */
const CartContext = createContext();

export function CartProvider({ children }) {
  const [itens, setItens] = useLocalStorage('carrinho_joalheria', []);

  function adicionarAoCarrinho(produto) {
    setItens((prev) => {
      const existe = prev.find((item) => item.id === produto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      return [...prev, { ...produto, quantidade: 1 }];
    });
    toast.success(`${produto.nome} adicionado à sacola!`);
  }

  function alterarQuantidade(id, delta) {
    setItens((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade + delta } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function removerDoCarrinho(id) {
    setItens((prev) => prev.filter((item) => item.id !== id));
    toast.info('Item removido da sacola.');
  }

  function limparCarrinho() {
    setItens([]);
  }

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <CartContext.Provider
      value={{
        itens,
        adicionarAoCarrinho,
        alterarQuantidade,
        removerDoCarrinho,
        limparCarrinho,
        totalItens,
        valorTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
