import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('cliente_joalheria');
    return salvo ? JSON.parse(salvo) : null;
  });

  function entrar(dadosCliente) {
    setUsuario(dadosCliente);
    localStorage.setItem('cliente_joalheria', JSON.stringify(dadosCliente));
  }

  function sair() {
    setUsuario(null);
    localStorage.removeItem('cliente_joalheria');
  }

  return (
    <AuthContext.Provider value={{ usuario, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);