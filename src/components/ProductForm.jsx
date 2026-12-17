export default function ProductForm({
  form,
  editandoId,
  salvando,
  colecoes = [],
  modoColecao,
  onModoColecaoChange,
  onChange,
  onSubmit,
  onCancelar,
}) {
  return (
    <form className="cartao" onSubmit={onSubmit}>
      <h2>{editandoId ? `Editar Joia #${editandoId}` : 'Cadastrar Nova Joia'}</h2>

      <label htmlFor="prod-nome">Nome da Joia</label>
      <input
        id="prod-nome"
        name="nome"
        value={form.nome}
        onChange={onChange}
        placeholder="Ex.: Anel Solitário Ouro"
        required
      />

      <label htmlFor="prod-categoria">Categoria</label>
      <select id="prod-categoria" name="categoria" value={form.categoria} onChange={onChange}>
        <option value="aneis">Anéis</option>
        <option value="colares">Colares</option>
        <option value="brincos">Brincos</option>
        <option value="pulseiras">Pulseiras</option>
      </select>

      <label>Como deseja definir a coleção?</label>
        <select value={modoColecao} onChange={onModoColecaoChange}>
          <option value="existente">Adicionar a uma coleção existente</option>
          <option value="nova">Criar uma nova coleção</option>
        </select>

        {modoColecao === 'existente' ? (
          <>
            <label>Coleção existente</label>
            <select
              name="colecao"
              value={form.colecao}
              onChange={onChange}
              disabled={colecoes.length === 0}
            >
              {colecoes.length === 0 ? (
                <option value="">Nenhuma coleção cadastrada</option>
              ) : (
                colecoes.map((colecao) => (
                  <option key={colecao} value={colecao}>
                    {colecao}
                  </option>
                ))
              )}
            </select>
            {colecoes.length === 0 && (
              <p className="subtitulo">
                Ainda não existem coleções. Escolha “Criar uma nova coleção”.
              </p>
            )}
          </>
) : (
   <>
        <label>Nome da nova coleção</label>
        <input
          name="colecao"
          value={form.colecao}
          onChange={onChange}
          placeholder="Ex.: Golden Romance"
        />
      </>
    )}

      <label htmlFor="prod-preco">Preço (R$)</label>
      <input
        id="prod-preco"
        name="preco"
        type="number"
        step="0.01"
        min="0.01"
        value={form.preco}
        onChange={onChange}
        placeholder="199.90"
        required
      />

      <label htmlFor="prod-imagem">URL da Imagem</label>
      <input
        id="prod-imagem"
        name="imagem"
        value={form.imagem}
        onChange={onChange}
        placeholder="/images/produtos/..."
      />

      <label htmlFor="prod-descricao">Descrição</label>
      <textarea
        id="prod-descricao"
        name="descricao"
        rows={3}
        value={form.descricao}
        onChange={onChange}
        placeholder="Detalhes sobre o material, banho e lapidação..."
      />

      <div className="botoes">
        <button type="submit" className="btn btn-salvar" disabled={salvando}>
          {salvando ? 'Salvando...' : editandoId ? 'Atualizar (PUT)' : 'Inserir (POST)'}
        </button>
        {editandoId && (
          <button type="button" className="btn btn-cancelar" onClick={onCancelar} disabled={salvando}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
