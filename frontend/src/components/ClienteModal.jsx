import { createCliente, updateCliente } from '../api/clientes';
import ClienteForm from './ClienteForm';

export default function ClienteModal({ cliente, onSaved, onClose }) {
  const isEdit = Boolean(cliente?.id);

  const handleSubmit = async (data) => {
    const res = isEdit
      ? await updateCliente(cliente.id, data)
      : await createCliente(data);
    if (res.error) { alert(res.error); return; }
    onSaved();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <ClienteForm initialData={cliente} onSubmit={handleSubmit} onCancel={onClose} />
      </div>
    </div>
  );
}
