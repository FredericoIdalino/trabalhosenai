import { useState } from 'react';

const empty = { nome: '', email: '', telefone: '', cpf: '' };

export default function ClienteForm({ initialData = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...empty, ...initialData });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const campos = ['nome', 'email', 'telefone', 'cpf'];
    if (campos.some((k) => !form[k]?.trim())) {
      alert('Preencha todos os campos');
      return;
    }
    onSubmit({ nome: form.nome, email: form.email, telefone: form.telefone, cpf: form.cpf });
  };

  const campos = [
    { key: 'nome', label: 'Nome', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'telefone', label: 'Telefone', type: 'text' },
    { key: 'cpf', label: 'CPF', type: 'text' },
  ];

  return (
    <form onSubmit={handleSubmit}>
      {campos.map(({ key, label, type }) => (
        <div key={key} className="campo">
          <label>{label}</label>
          <input
            type={type}
            value={form[key]}
            onChange={set(key)}
            placeholder={label}
          />
        </div>
      ))}
      <div className="form-acoes">
        <button type="submit" className="btn-salvar">Salvar</button>
        <button type="button" className="btn-cancelar" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}
