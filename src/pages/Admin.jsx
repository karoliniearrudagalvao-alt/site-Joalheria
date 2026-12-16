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

// Compara nomes sem diferenciar maiúsculas/minúsculas ou espaços extras.
function normalizarColecao(nome = '') {
  return nome.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR');
}

export default function Admin() {
  const [produtos, setProdutos] = useState([]);
  const [colecoes, setColecoes] = useState([]);
  const [form, setForm] = useState(formVazio);
  const [editandoId, setEditandoId] = useState(null);
  const [termo, setTermo] = useState('');
  const [modoColecao, setModoColecao] = useState('existente');

  async function carregar() {
    const dados = await listarProdutos();
    setProdutos(dados);

    // A lista de coleções vem sempre do catálogo completo, não dos resultados da busca.
    const nomesUnicos = new Map();
    dados.forEach((produto) => {
      const nome = (produto.colecao || '').trim().replace(/\s+/g, ' ');
      const chave = normalizarColecao(nome);

      if (chave && !nomesUnicos.has(chave)) {
        nomesUnicos.set(chave, nome);
      }
    });

    setColecoes(
      [...nomesUnicos.values()].sort((a, b) =>
        a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
      )
    );
  }

  useEffect(() => {
    carregar();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleModoColecaoChange(e) {
    const novoModo = e.target.value;
    setModoColecao(novoModo);

    setForm((formAtual) => ({
      ...formAtual,
      colecao:
        novoModo === 'existente'
          ? colecoes[0] || ''
          : '',
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const nomeInformado = form.colecao.trim().replace(/\s+/g, ' ');

    if (!form.nome.trim() || !form.preco || !nomeInformado) {
      toast.error('Preencha nome, coleção e preço.');
      return;
    }

    // Reaproveita a grafia já cadastrada quando o nome informado corresponde
    // a uma coleção existente (inclusive em caso de diferença de caixa/espaços).
    const colecaoExistente = colecoes.find(
      (nome) => normalizarColecao(nome) === normalizarColecao(nomeInformado)
    );

    if (modoColecao === 'existente' && !colecaoExistente) {
      toast.error('Selecione uma coleção existente ou escolha criar uma nova.');
      return;
    }

    const nomeFinalColecao = colecaoExistente || nomeInformado;
    const encontrouDuplicata =
      modoColecao === 'nova' && Boolean(colecaoExistente);

    const produtoPayload = {
      ...form,
      nome: form.nome.trim(),
      colecao: nomeFinalColecao,
      preco: Number(form.preco),
      imagem:
        form.imagem ||
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    };

    if (editandoId) {
      await atualizarProduto(editandoId, produtoPayload);
      toast.success('Joia atualizada com sucesso!');
    } else {
      await criarProduto(produtoPayload);
      toast.success('Nova joia cadastrada com sucesso!');
    }

    if (encontrouDuplicata) {
      toast.info(`A coleção "${nomeFinalColecao}" já existia. O produto foi associado a ela.`);
    }

    setForm(formVazio);
    setEditandoId(null);
    setModoColecao('existente');
    await carregar();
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
    setModoColecao('existente');
    setEditandoId(produto.id);
  }

  function cancelarEdicao() {
    setForm(formVazio);
    setEditandoId(null);
    setModoColecao('existente');
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja realmente excluir esta joia?')) return;
    await excluirProduto(id);
    toast.info('Joia excluída.');
    await carregar();
  }

  async function handlePesquisar(e) {
    e.preventDefault();
    if (termo.trim() === '') {
      await carregar();
      return;
    }
    const dados = await buscarProdutos(termo);
    setProdutos(dados);
  }

  async function limparPesquisa() {
    setTermo('');
    await carregar();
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

          <label>Como deseja definir a coleção?</label>
          <select value={modoColecao} onChange={handleModoColecaoChange}>
            <option value="existente">Adicionar a uma coleção existente</option>
            <option value="nova">Criar uma nova coleção</option>
          </select>

          {modoColecao === 'existente' ? (
            <>
              <label>Coleção existente</label>
              <select
                name="colecao"
                value={form.colecao}
                onChange={handleChange}
                disabled={colecoes.length === 0}
              >
                {colecoes.length === 0 ? (
                  <option value="">Nenhuma coleção cadastrada</option>
                ) : (
                  colecoes.map((colecao) => (
                    <option key={normalizarColecao(colecao)} value={colecao}>
                      {colecao}
                    </option>
                  ))
                )}
              </select>
              {colecoes.length === 0 && (
                <p className="subtitulo">Ainda não existem coleções. Escolha “Criar uma nova coleção”.</p>
              )}
            </>
          ) : (
            <>
              <label>Nome da nova coleção</label>
              <input
                name="colecao"
                value={form.colecao}
                onChange={handleChange}
                placeholder="Ex.: Golden Romance"
              />
            </>
          )}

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
