import { useState } from 'react';
import { toast } from 'react-toastify';
import { cadastrarCliente, consultarCep, loginCliente } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function Auth() {
  const { usuario, entrar, sair } = useAuth();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erro, setErro] = useState('');
  const [form, setForm] = useState({ nome: '', email: '', senha: '', cep: '', cidade: '' });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleBlurCep() {
    const cepLimpo = form.cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) return;

    setBuscandoCep(true);
    try {
      const endereco = await consultarCep(form.cep);
      if (endereco) {
        setForm((prev) => ({ ...prev, cidade: `${endereco.localidade} - ${endereco.uf}` }));
        toast.info('Cidade preenchida automaticamente pelo CEP!');
      } else {
        toast.warn('CEP não encontrado.');
      }
    } catch {
      toast.error('Não foi possível consultar o CEP no momento.');
    } finally {
      setBuscandoCep(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      if (modoCadastro) {
        if (!form.nome.trim() || !form.email.trim() || !form.senha) {
          setErro('Preencha nome, e-mail e senha.');
          return;
        }
        const novo = await cadastrarCliente(form);
        entrar(novo);
        toast.success('Cadastro realizado com sucesso!');
      } else {
        const cliente = await loginCliente(form.email, form.senha);
        if (!cliente) {
          setErro('E-mail ou senha inválidos.');
          toast.error('E-mail ou senha inválidos.');
          return;
        }
        entrar(cliente);
        toast.success(`Bem-vindo(a), ${cliente.nome}!`);
      }
    } catch (err) {
      const mensagem =
        err.message && err.message.includes('cadastrada')
          ? err.message
          : 'Erro ao conectar com o servidor. Verifique se o JSON Server está rodando.';
      setErro(mensagem);
      toast.error(mensagem);
    } finally {
      setCarregando(false);
    }
  }

  if (usuario) {
    return (
      <main className="container secao centro">
        <div className="cartao auth-box">
          <h2>Olá, {usuario.nome}</h2>
          <p>E-mail: {usuario.email}</p>
          {usuario.cidade && <p>Cidade: {usuario.cidade}</p>}
          <button type="button" className="btn-primario" onClick={sair}>
            Sair da Conta
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container secao">
      <form className="cartao auth-box" onSubmit={handleSubmit}>
        <h2>{modoCadastro ? 'Criar Conta' : 'Entrar na Minha Conta'}</h2>

        {erro && <p className="alerta-erro">{erro}</p>}

        {modoCadastro && (
          <>
            <label htmlFor="auth-nome">Nome Completo</label>
            <input id="auth-nome" name="nome" value={form.nome} onChange={handleChange} required />
          </>
        )}

        <label htmlFor="auth-email">E-mail</label>
        <input
          id="auth-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="auth-senha">Senha</label>
        <input
          id="auth-senha"
          name="senha"
          type="password"
          value={form.senha}
          onChange={handleChange}
          required
        />

        {modoCadastro && (
          <>
            <label htmlFor="auth-cep">CEP</label>
            <input
              id="auth-cep"
              name="cep"
              value={form.cep}
              onChange={handleChange}
              onBlur={handleBlurCep}
              placeholder="00000-000"
            />
            {buscandoCep && <small className="texto-auxiliar">Consultando CEP...</small>}

            <label htmlFor="auth-cidade">Cidade / UF</label>
            <input id="auth-cidade" name="cidade" value={form.cidade} onChange={handleChange} />
          </>
        )}

        <button type="submit" className="btn-primario" disabled={carregando}>
          {carregando ? 'Processando...' : modoCadastro ? 'Cadastrar' : 'Entrar'}
        </button>

        <button
          type="button"
          className="btn-link"
          onClick={() => {
            setErro('');
            setModoCadastro(!modoCadastro);
          }}
        >
          {modoCadastro ? 'Já tenho conta? Fazer login' : 'Não tem conta? Cadastre-se'}
        </button>
      </form>
    </main>
  );
}
