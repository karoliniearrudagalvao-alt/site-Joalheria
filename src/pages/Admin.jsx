import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  listarProdutos,
  buscarProdutos,
  criarProduto,
  atualizarProduto,
  excluirProduto,
} from '../services/api';
import ProductTable from '../components/ProductTable';

const formVazio = {
  nome: '',
  categoria: 'aneis',
  colecao: '',
  preco: '',
  imagem: '',
  descricao: '',
};

export default function Admin() {
    // useState: armazena os dados dinâmicos que provocam re-renderização na tela
  const [produtos, setProdutos] = useState([]);
  const [form, setForm] = useState(formVazio);
  const [editandoId, setEditandoId] = useState(null);
  const [termo, setTermo] = useState('');

  async function carregar() {
    const dados = await listarProdutos();
    setProdutos(dados);
  }

  useEffect(() => {
    carregar();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome || !form.preco || !form.colecao) {
      toast.error('Preencha nome, coleção e preço.');
      return;
    }

    const produtoPayload = {
      ...form,
      preco: Number(form.preco),
      imagem: form.imagem || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    };

    if (editandoId) {
      await atualizarProduto(editandoId, produtoPayload);
      toast.success('Joia atualizada com sucesso!');
    } else {
      await criarProduto(produtoPayload);
      toast.success('Nova joia cadastrada com sucesso!');
    }

    setForm(formVazio);
    setEditandoId(null);
    carregar();
  }

  function handleEditar(produto) {
    setForm({
      nome: produto.nome,
      categoria: produto.categoria,
      colecao: produto.colecao,
      preco: produto.preco,
      imagem: produto.imagem,
      descricao: produto.descricao || '',
    });
    setEditandoId(produto.id);
  }

  function cancelarEdicao() {
    setForm(formVazio);
    setEditandoId(null);
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja realmente excluir esta joia?')) return;
    await excluirProduto(id);
    toast.info('Joia excluída.');
    carregar();
  }

  async function handlePesquisar(e) {
    e.preventDefault();
    if (termo.trim() === '') {
      carregar();
      return;
    }
    const dados = await buscarProdutos(termo);
    setProdutos(dados);
  }

  function limparPesquisa() {
    setTermo('');
    carregar();
  }

  return (
    <main className="container secao">
      <h1>Painel de Controle — Joalheria</h1>
      <p className="subtitulo">Área administrativa para gerenciar o catálogo de joias.</p>

      <div className="painel-grid">
        <form className="cartao" onSubmit={handleSubmit}>
          <h2>{editandoId ? `Editar Joia #${editandoId}` : 'Cadastrar Nova Joia'}</h2>

          <label>Nome da Joia</label>
          <input name="nome" value={form.nome} onChange={handleChange} placeholder="Ex.: Anel Solitário Ouro" />

          <label>Categoria</label>
          <select name="categoria" value={form.categoria} onChange={handleChange}>
            <option value="aneis">Anéis</option>
            <option value="colares">Colares</option>
            <option value="brincos">Brincos</option>
            <option value="pulseiras">Pulseiras</option>
          </select>

          <label>Coleção</label>
          <input name="colecao" value={form.colecao} onChange={handleChange} placeholder="Ex.: Golden Romance" />

          <label>Preço (R$)</label>
          <input name="preco" type="number" step="0.01" value={form.preco} onChange={handleChange} placeholder="199.90" />

          <label>URL da Imagem</label>
          <input name="imagem" value={form.imagem} onChange={handleChange} placeholder="https://..." />

          <div className="botoes">
            <button type="submit" className="btn btn-salvar">
              {editandoId ? 'Atualizar (PUT)' : 'Inserir (POST)'}
            </button>
            {editandoId && (
              <button type="button" className="btn btn-cancelar" onClick={cancelarEdicao}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <form className="cartao" onSubmit={handlePesquisar}>
          <h2>Pesquisar no Catálogo</h2>
          <label>Nome, categoria ou coleção</label>
          <input
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Digite para buscar..."
          />
          <div className="botoes">
            <button type="submit" className="btn btn-pesquisar">Pesquisar (GET)</button>
            <button type="button" className="btn btn-cancelar" onClick={limparPesquisa}>
              Limpar
            </button>
          </div>
        </form>
      </div>

      <ProductTable produtos={produtos} onEditar={handleEditar} onExcluir={handleExcluir} />
    </main>
  );
}