import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
/**
 * CONTEXTO DO CARRINHO (useContext + localStorage)
 * Permite que qualquer componente (ProductCard, Header, Cart) leia ou altere
 * os itens da sacola sem precisar passar props manualmente de pai para filho.
 */
const CartContext = createContext();
// Inicializa o estado lendo o localStorage para manter a sacola salva após F5
export function CartProvider({ children }) {
  const [itens, setItens] = useState(() => {
    const salvo = localStorage.getItem('carrinho_joalheria');
    return salvo ? JSON.parse(salvo) : [];
  });
// useEffect monitora mudanças em 'itens' e grava a nova lista no navegador
  useEffect(() => {
    localStorage.setItem('carrinho_joalheria', JSON.stringify(itens));
  }, [itens]);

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