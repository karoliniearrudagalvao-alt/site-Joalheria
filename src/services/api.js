const BASE_URL = import.meta.env.VITE_API_URL || 'https://site-joalheria-api.onrender.com';

/**
 * CAMADA DE SERVIÇOS (API)
 * Centraliza todas as requisições assíncronas (fetch) para o JSON Server
 * e para a API pública ViaCEP, com tratamento padronizado de respostas HTTP.
 */
async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Erro na requisição (${res.status})`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// GET: Busca todos os produtos cadastrados no db.json
export async function listarProdutos() {
  return request(`${BASE_URL}/produtos`);
}

export async function listarProdutosPorCategoria(categoria) {
  return request(`${BASE_URL}/produtos?categoria=${encodeURIComponent(categoria)}`);
}

export async function buscarProdutos(termo) {
  return request(`${BASE_URL}/produtos?q=${encodeURIComponent(termo)}`);
}

// POST: Envia um novo objeto de produto em JSON para ser salvo no banco
export async function criarProduto(produto) {
  return request(`${BASE_URL}/produtos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
}

// PUT: Atualiza um produto existente identificando-o pelo ID na URL
export async function atualizarProduto(id, produto) {
  return request(`${BASE_URL}/produtos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
}

// DELETE: Remove permanentemente um registro pelo ID
export async function excluirProduto(id) {
  return request(`${BASE_URL}/produtos/${id}`, { method: 'DELETE' });
}

// --- CLIENTES & API EXTERNA (ViaCEP) ---
export async function buscarClientePorEmail(email) {
  const dados = await request(
    `${BASE_URL}/clientes?email=${encodeURIComponent(email.trim().toLowerCase())}`
  );
  return dados[0] || null;
}

export async function cadastrarCliente(cliente) {
  const existente = await buscarClientePorEmail(cliente.email);
  if (existente) {
    throw new Error('Já existe uma conta cadastrada com este e-mail.');
  }

  return request(`${BASE_URL}/clientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...cliente,
      email: cliente.email.trim().toLowerCase(),
    }),
  });
}

export async function loginCliente(email, senha) {
  const dados = await request(
    `${BASE_URL}/clientes?email=${encodeURIComponent(email.trim().toLowerCase())}&senha=${encodeURIComponent(senha)}`
  );
  return dados[0] || null;
}

export async function consultarCep(cep) {
  const cepLimpo = cep.replace(/\D/g, '');
  if (cepLimpo.length !== 8) return null;
  const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  if (!res.ok) {
    throw new Error('Falha ao consultar CEP.');
  }
  const dados = await res.json();
  return dados.erro ? null : dados;
}
