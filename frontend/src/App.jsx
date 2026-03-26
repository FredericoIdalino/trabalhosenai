import { useState, useEffect } from 'react';
import { getClientes, deleteCliente } from './api/clientes';
import ClienteList from './components/ClienteList';
import ClienteModal from './components/ClienteModal';
import './App.css';

export default function App() {
  const [clientes, setClientes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const load = () => getClientes().then(setClientes);

  useEffect(() => { load(); }, []);

  const handleNew = () => { setEditing({}); setShowModal(true); };
  const handleEdit = (c) => { setEditing(c); setShowModal(true); };
  const handleClose = () => { setShowModal(false); setEditing(null); };
  const handleSaved = () => { handleClose(); load(); };

  const handleDelete = async (id) => {
    if (!confirm('Deseja remover este cliente?')) return;
    await deleteCliente(id);
    load();
  };

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <h1>Clientes</h1>
          <span>{clientes.length} cadastrado{clientes.length !== 1 ? 's' : ''}</span>
        </div>
        <button className="btn-novo" onClick={handleNew}>
          + Novo Cliente
        </button>
      </div>

      <ClienteList clientes={clientes} onEdit={handleEdit} onDelete={handleDelete} />

      {showModal && (
        <ClienteModal cliente={editing} onSaved={handleSaved} onClose={handleClose} />
      )}
    </div>
  );
}
