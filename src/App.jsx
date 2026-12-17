import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import About from './pages/About';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

/**
 * GERENCIADOR DE ROTAS (react-router-dom)
 * Controla a navegação entre páginas sem recarregar o navegador.
 */
export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <ToastContainer position="bottom-right" autoClose={2500} />
      <div className="app-conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:tipo" element={<Category />} />
          <Route path="/historia" element={<About />} />
          <Route path="/conta" element={<Auth />} />
          <Route path="/carrinho" element={<Cart />} />
          {/* ROTA OCULTA: acessada apenas digitando /painel-controle na barra de endereços */}
          <Route path="/painel-controle" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
