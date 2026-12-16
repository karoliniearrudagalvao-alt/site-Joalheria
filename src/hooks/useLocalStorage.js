import { useEffect, useState } from 'react';

/**
 * Custom hook para sincronizar estado React com localStorage com tratamento de erro.
 */
export function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const salvo = localStorage.getItem(chave);
      return salvo !== null ? JSON.parse(salvo) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      if (valor === null || valor === undefined) {
        localStorage.removeItem(chave);
      } else {
        localStorage.setItem(chave, JSON.stringify(valor));
      }
    } catch {
      // Ignora falhas de cota ou modo privado no navegador
    }
  }, [chave, valor]);

  return [valor, setValor];
}
