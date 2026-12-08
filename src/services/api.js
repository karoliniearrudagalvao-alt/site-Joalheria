const BASE_URL = 'http://localhost:3001';
/**
 * CAMADA DE SERVIÇOS (API)
 * Centraliza todas as requisições assíncronas (fetch) para o JSON Server
 * e para a API pública ViaCEP, evitando repetir URLs nos componentes.
 */
// GET: Busca todos os produtos cadastrados no db.json
export async function listarProdutos() {
  const res = await fetch(`${BASE_URL}/produtos`);
  return res.json();
}

export async function listarProdutosPorCategoria(categoria) {
  const res = await fetch(`${BASE_URL}/produtos?categoria=${encodeURIComponent(categoria)}`);
  return res.json();
}

export async function buscarProdutos(termo) {
  const res = await fetch(`${BASE_URL}/produtos?q=${encodeURIComponent(termo)}`);
  return res.json();
}
// POST: Envia um novo objeto de produto em JSON para ser salvo no banco
export async function criarProduto(produto) {
  const res = await fetch(`${BASE_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return res.json();
}
// PUT: Atualiza um produto existente identificando-o pelo ID na URL
export async function atualizarProduto(id, produto) {
  const res = await fetch(`${BASE_URL}/produtos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return res.json();
}
// DELETE: Remove permanentemente um registro pelo ID
export async function excluirProduto(id) {
  await fetch(`${BASE_URL}/produtos/${id}`, { method: 'DELETE' });
}

// --- CLIENTES & API EXTERNA (ViaCEP) ---
export async function cadastrarCliente(cliente) {
  const res = await fetch(`${BASE_URL}/clientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente),
  });
  return res.json();
}

export async function loginCliente(email, senha) {
  const res = await fetch(
    `${BASE_URL}/clientes?email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`
  );
  const dados = await res.json();
  return dados[0] || null;
}

export async function consultarCep(cep) {
  const cepLimpo = cep.replace(/\D/g, '');
  if (cepLimpo.length !== 8) return null;
  const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  const dados = await res.json();
  return dados.erro ? null : dados;
}