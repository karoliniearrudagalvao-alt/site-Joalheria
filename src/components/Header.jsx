import { Link } from 'react-router-dom';
import { ShoppingBag, User } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { totalItens } = useCart();
  const { usuario } = useAuth();

  return (
    <header className="topo">
      <div className="aviso-topo"></div>
      <div className="nav-principal">
        <nav className="menu-links">
          <Link to="/">Home</Link>
          <Link to="/categoria/aneis">Anéis</Link>
          <Link to="/categoria/colares">Colares</Link>
          <Link to="/categoria/brincos">Brincos</Link>
          <Link to="/categoria/pulseiras">Pulseiras</Link>
          <Link to="/historia">Nossa História</Link>
        </nav>

        <Link to="/" className="logo">JOALHERIA KMRS</Link>

        <div className="acoes-topo">
          <Link to="/conta" className="icone-link">
            <User size={20} />
            <span>{usuario ? usuario.nome.split(' ')[0] : 'Entrar'}</span>
          </Link>
          <Link to="/carrinho" className="icone-link">
            <ShoppingBag size={20} />
            <span className="badge">{totalItens}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}