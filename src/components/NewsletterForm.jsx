import { useState } from 'react';
import { Mail } from 'lucide-react';
import { toast } from 'react-toastify';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const limpo = email.trim();
    if (!limpo || !limpo.includes('@')) {
      toast.error('Informe um e-mail válido.');
      return;
    }
    toast.success('Inscrição confirmada! Use o cupom KMRS10 na sua primeira compra.');
    setEmail('');
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Seu e-mail para novidades
      </label>
      <div className="newsletter-input-group">
        <Mail size={16} className="newsletter-icon" />
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Seu e-mail para novidades"
          required
        />
        <button type="submit" className="btn-primario">
          Inscrever
        </button>
      </div>
    </form>
  );
}
