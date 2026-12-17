export default function ProductTable({ produtos, onEditar, onExcluir }) {
  if (produtos.length === 0) {
    return <p className="vazio">Nenhuma joia encontrada.</p>;
  }

  return (
    <div className="tabela-wrapper">
      <table className="tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Joia</th>
            <th>Categoria</th>
            <th>Coleção</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nome}</td>
              <td>{item.categoria}</td>
              <td>{item.colecao}</td>
              <td>R$ {Number(item.preco).toFixed(2).replace('.', ',')}</td>
              <td>
                <div className="acoes">
                  <button type="button" className="btn btn-editar" onClick={() => onEditar(item)}>
                    Editar
                  </button>
                  <button type="button" className="btn btn-excluir" onClick={() => onExcluir(item)}>
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
