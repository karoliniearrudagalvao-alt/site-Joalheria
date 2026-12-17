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
import ProductForm from '../components/ProductForm';
import ConfirmModal from '../components/ConfirmModal';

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

function extrairColecoesUnicas(produtosLista = []) {
  const nomesUnicos = new Map();
  produtosLista.forEach((produto) => {
    const nome = (produto.colecao || '').trim().replace(/\s+/g, ' ');
    const chave = normalizarColecao(nome);
    if (chave && !nomesUnicos.has(chave)) {
      nomesUnicos.set(chave, nome);
    }
  });
  return [...nomesUnicos.values()].sort((a, b) =>
    a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
  );
}

export default function Admin() {
  const [produtos, setProdutos] = useState([]);
  const [colecoes, setColecoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [form, setForm] = useState(formVazio);
  const [editandoId, setEditandoId] = useState(null);
  const [termo, setTermo] = useState('');
  const [modoColecao, setModoColecao] = useState('existente');
  const [produtoParaExcluir, setProdutoParaExcluir] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      const dados = await listarProdutos();
      setProdutos(dados);
      // A lista de coleções vem sempre do catálogo completo, não dos resultados da busca.
      setColecoes(extrairColecoesUnicas(dados));
    } catch {
      setErro('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    let ativo = true;
    listarProdutos()
      .then((dados) => {
        if (!ativo) return;
        setProdutos(dados);
        setColecoes(extrairColecoesUnicas(dados));
      })
      .catch(() => {
        if (ativo) {
          setErro('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.');
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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

    const precoNumerico = Number(form.preco);
    if (Number.isNaN(precoNumerico) || precoNumerico <= 0) {
      toast.error('Informe um preço válido maior que zero.');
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
      preco: precoNumerico,
      imagem: form.imagem.trim() || '/images/produtos/colar-ponto-de-luz.jpg',
    };

    setSalvando(true);
    try {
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
    } catch {
      toast.error('Erro ao salvar a joia. Verifique se o JSON Server está rodando.');
    } finally {
      setSalvando(false);
    }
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelarEdicao() {
    setForm(formVazio);
    setEditandoId(null);
    setModoColecao('existente');
  }

  async function confirmarExclusao() {
    if (!produtoParaExcluir) return;
    try {
      await excluirProduto(produtoParaExcluir.id);
      toast.info('Joia excluída.');
      setProdutoParaExcluir(null);
      await carregar();
    } catch {
      toast.error('Erro ao excluir a joia. Verifique se o servidor está ativo.');
    }
  }

  async function handlePesquisar(e) {
    e.preventDefault();
    if (termo.trim() === '') {
      await carregar();
      return;
    }
    setCarregando(true);
    setErro('');
    try {
      const dados = await buscarProdutos(termo.trim());
      setProdutos(dados);
    } catch {
      setErro('Não foi possível realizar a busca no catálogo.');
    } finally {
      setCarregando(false);
    }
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
        <ProductForm
          form={form}
          editandoId={editandoId}
          salvando={salvando}
          colecoes={colecoes}
          modoColecao={modoColecao}
          onModoColecaoChange={handleModoColecaoChange}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancelar={cancelarEdicao}
        />

        <form className="cartao" onSubmit={handlePesquisar}>
          <h2>Pesquisar no Catálogo</h2>
          <label htmlFor="admin-busca">Nome, categoria ou coleção</label>
          <input
            id="admin-busca"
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

      {erro && <p className="alerta-erro">{erro}</p>}
      {carregando ? (
        <p className="vazio">Carregando catálogo...</p>
      ) : (
        <ProductTable
          produtos={produtos}
          onEditar={handleEditar}
          onExcluir={(item) => setProdutoParaExcluir(item)}
        />
      )}

      <ConfirmModal
        aberto={Boolean(produtoParaExcluir)}
        titulo="Excluir joia do catálogo"
        mensagem={
          produtoParaExcluir
            ? `Tem certeza que deseja excluir "${produtoParaExcluir.nome}"? Essa ação não pode ser desfeita.`
            : ''
        }
        textoConfirmar="Sim, excluir"
        onConfirmar={confirmarExclusao}
        onCancelar={() => setProdutoParaExcluir(null)}
      />
    </main>
  );
}