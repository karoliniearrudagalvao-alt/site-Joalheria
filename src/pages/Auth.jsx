import { useState } from 'react';
import { toast } from 'react-toastify';
import { cadastrarCliente, consultarCep, loginCliente } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function Auth() {
  const { usuario, entrar, sair } = useAuth();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [form, setForm] = useState({ nome: '', email: '', senha: '', cep: '', cidade: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleBlurCep() {
    const endereco = await consultarCep(form.cep);
    if (endereco) {
      setForm((prev) => ({ ...prev, cidade: `${endereco.localidade} - ${endereco.uf}` }));
      toast.info('Cidade preenchida automaticamente pelo CEP!');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (modoCadastro) {
      if (!form.nome || !form.email || !form.senha) {
        toast.error('Preencha nome, e-mail e senha.');
        return;
      }
      const novo = await cadastrarCliente(form);
      entrar(novo);
      toast.success('Cadastro realizado com sucesso!');
    } else {
      const cliente = await loginCliente(form.email, form.senha);
      if (!cliente) {
        toast.error('E-mail ou senha inválidos.');
        return;
      }
      entrar(cliente);
      toast.success(`Bem-vindo(a), ${cliente.nome}!`);
    }
  }

  if (usuario) {
    return (
      <main className="container secao centro">
        <div className="cartao auth-box">
          <h2>Olá, {usuario.nome}</h2>
          <p>E-mail: {usuario.email}</p>
          {usuario.cidade && <p>Cidade: {usuario.cidade}</p>}
          <button className="btn-primario" onClick={sair}>Sair da Conta</button>
        </div>
      </main>
    );
  }

  return (
    <main className="container secao">
      <form className="cartao auth-box" onSubmit={handleSubmit}>
        <h2>{modoCadastro ? 'Criar Conta' : 'Entrar na Minha Conta'}</h2>

        {modoCadastro && (
          <>
            <label>Nome Completo</label>
            <input name="nome" value={form.nome} onChange={handleChange} required />
          </>
        )}

        <label>E-mail</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} required />

        <label>Senha</label>
        <input name="senha" type="password" value={form.senha} onChange={handleChange} required />

        {modoCadastro && (
          <>
            <label>CEP</label>
            <input
              name="cep"
              value={form.cep}
              onChange={handleChange}
              onBlur={handleBlurCep}
              placeholder="00000-000"
            />
            <label>Cidade / UF</label>
            <input name="cidade" value={form.cidade} onChange={handleChange} />
          </>
        )}

        <button type="submit" className="btn-primario">
          {modoCadastro ? 'Cadastrar' : 'Entrar'}
        </button>

        <button
          type="button"
          className="btn-link"
          onClick={() => setModoCadastro(!modoCadastro)}
        >
          {modoCadastro ? 'Já tenho conta? Fazer login' : 'Não tem conta? Cadastre-se'}
        </button>
      </form>
    </main>
  );
}