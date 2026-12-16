import { Link } from 'react-router-dom';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-grid">
        <div>
          <h3 className="logo">JOALHERIA KMRS</h3>
          <p>Peças atemporais criadas para celebrar momentos inesquecíveis.</p>
        </div>
        <div>
          <h4>Categorias</h4>
          <Link to="/categoria/aneis">Anéis</Link>
          <Link to="/categoria/colares">Colares</Link>
          <Link to="/categoria/brincos">Brincos</Link>
          <Link to="/categoria/pulseiras">Pulseiras</Link>
        </div>
        <div>
          <h4>Institucional</h4>
          <Link to="/historia">Nossa História</Link>
          <Link to="/conta">Minha Conta</Link>
          <Link to="/carrinho">Minha Sacola</Link>
        </div>
        <div>
          <h4>Clube KMRS</h4>
          <p>Receba lançamentos e 10% OFF na primeira compra.</p>
          <NewsletterForm />
        </div>
      </div>
      <p className="copyright">© 2026 Joalheria KMRS. Todos os direitos reservados.</p>
    </footer>
  );
}
