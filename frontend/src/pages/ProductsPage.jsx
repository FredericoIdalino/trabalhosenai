import { useState } from 'react';
import { Button, Typography, Select, message } from 'antd';
import ProductList from '../components/products/ProductList';
import ProductForm from '../components/products/ProductForm';
import { useProducts } from '../hooks/useProducts';
import { useUsers } from '../hooks/useUsers';
import { productService } from '../services/productService';

export default function ProductsPage() {
  const { users } = useUsers();
  const clientes = users.filter((u) => u.role === 'cliente');
  const [selectedCliente, setSelectedCliente] = useState(null);
  const { products, loading, reload } = useProducts(selectedCliente);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleEdit = (p) => { setEditing(p); setModalOpen(true); };
  const handleNew = () => { setEditing(null); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditing(null); };

  const handleSubmit = async (values) => {
    try {
      if (editing?.id) {
        await productService.update(editing.id, values);
        message.success('Produto atualizado');
      } else {
        await productService.create(values);
        message.success('Produto criado');
      }
      handleClose();
      reload();
    } catch {
      message.error('Erro ao salvar produto');
    }
  };

  const handleDelete = async (id) => {
    try {
      await productService.remove(id);
      message.success('Produto removido');
      reload();
    } catch {
      message.error('Erro ao remover produto');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Typography.Title level={3} style={{ margin: 0 }}>Produtos</Typography.Title>
        <Button type="primary" onClick={handleNew} style={{ background: '#001529' }}>+ Novo Produto</Button>
      </div>
      <Select
        placeholder="Filtrar por cliente"
        allowClear
        style={{ width: 240, marginBottom: 16 }}
        options={clientes.map((c) => ({ value: c.id, label: c.name }))}
        onChange={setSelectedCliente}
      />
      <ProductList products={products} loading={loading} clienteId={selectedCliente} onEdit={handleEdit} onDelete={handleDelete} />
      <ProductForm open={modalOpen} onClose={handleClose} onSubmit={handleSubmit} initialData={editing} clientes={clientes} />
    </div>
  );
}
