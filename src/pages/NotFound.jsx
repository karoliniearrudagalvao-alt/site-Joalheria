import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container secao centro">
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link to="/" className="btn-primario">Voltar para a Home</Link>
    </main>
  );
}