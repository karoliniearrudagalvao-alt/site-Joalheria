import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { totalItens } = useCart();
  const { usuario } = useAuth();
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="topo">
      <div className="aviso-topo">FRETE GRÁTIS ACIMA DE R$ 299 • PARCELAMENTO EM ATÉ 6X SEM JUROS</div>
      <div className="nav-principal">
        <button
          type="button"
          className="btn-menu-mobile"
          onClick={() => setMenuAberto((prev) => !prev)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
        >
          {menuAberto ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`menu-links ${menuAberto ? 'aberto' : ''}`} aria-label="Menu principal">
          <NavLink to="/" end onClick={fecharMenu}>Home</NavLink>
          <NavLink to="/categoria/aneis" onClick={fecharMenu}>Anéis</NavLink>
          <NavLink to="/categoria/colares" onClick={fecharMenu}>Colares</NavLink>
          <NavLink to="/categoria/brincos" onClick={fecharMenu}>Brincos</NavLink>
          <NavLink to="/categoria/pulseiras" onClick={fecharMenu}>Pulseiras</NavLink>
          <NavLink to="/historia" onClick={fecharMenu}>Nossa História</NavLink>
        </nav>

        <Link to="/" className="logo" aria-label="Joalheria KMRS - Página inicial" onClick={fecharMenu}>
          <img src="/images/logo-kmrs.png" alt="Joalheria KMRS" className="logo-img" />
        </Link>

        <div className="acoes-topo">
          <Link to="/conta" className="icone-link" onClick={fecharMenu}>
            <User size={20} />
            <span>{usuario ? usuario.nome.split(' ')[0] : 'Entrar'}</span>
          </Link>
          <Link to="/carrinho" className="icone-link" onClick={fecharMenu} aria-label={`Sacola com ${totalItens} itens`}>
            <ShoppingBag size={20} />
            <span className="badge">{totalItens}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
