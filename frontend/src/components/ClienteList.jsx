export default function ClienteList({ clientes, onEdit, onDelete }) {
  if (!clientes.length) {
    return (
      <div className="table-wrapper">
        <div className="vazio">
          <span className="vazio-icon">👥</span>
          <span>Nenhum cliente cadastrado ainda.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>CPF</th>
            <th>Cadastrado em</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.id}>
              <td className="td-nome">{c.nome}</td>
              <td>{c.email}</td>
              <td>{c.telefone}</td>
              <td><span className="td-badge">{c.cpf}</span></td>
              <td>{new Date(c.created_at).toLocaleDateString('pt-BR')}</td>
              <td className="acoes">
                <button className="btn-editar" onClick={() => onEdit(c)}>Editar</button>
                <button className="btn-remover" onClick={() => onDelete(c.id)}>Remover</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
