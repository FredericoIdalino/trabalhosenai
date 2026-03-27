import { useState } from 'react';
import { Button, Typography, message, Drawer } from 'antd';
import TenantTable from '../components/tenants/TenantTable';
import TenantForm from '../components/tenants/TenantForm';
import ProductList from '../components/products/ProductList';
import ProductForm from '../components/products/ProductForm';
import { useTenants } from '../hooks/useTenants';
import { useProducts } from '../hooks/useProducts';
import { productService } from '../services/productService';

function TenantProductsDrawer({ tenant, open, onClose }) {
  const { products, loading, reload } = useProducts(tenant?.id);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleEdit = (p) => { setEditing(p); setModalOpen(true); };
  const handleNew = () => { setEditing(null); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditing(null); };

  const handleSubmit = async (values) => {
    try {
      const payload = { ...values, clienteId: tenant?.id, tenantId: tenant?.id };
      if (editing?.id) {
        await productService.update(editing.id, payload);
        message.success('Produto atualizado');
      } else {
        await productService.create(payload);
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
    <Drawer
      open={open}
      onClose={onClose}
      title={`Produtos — ${tenant?.name ?? ''}`}
      width={800}
      extra={
        <Button type="primary" onClick={handleNew} style={{ background: '#001529' }}>
          + Novo Produto
        </Button>
      }
    >
      <ProductList
        products={products}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        customSchema={tenant?.productFormSchema}
      />
      <ProductForm
        open={modalOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
        initialData={editing}
        clientes={[]}
        customSchema={tenant?.productFormSchema}
      />
    </Drawer>
  );
}


export default function TenantsPage() {
  const { tenants, loading, create, update, remove } = useTenants();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [drawerTenant, setDrawerTenant] = useState(null);

  const handleEdit = (t) => { setEditing(t); setModalOpen(true); };
  const handleNew = () => { setEditing(null); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditing(null); };

  const handleSubmit = async (values) => {
    try {
      if (editing?.id) {
        await update(editing.id, values);
        message.success('Cliente atualizado');
      } else {
        await create(values);
        message.success('Cliente criado');
      }
      handleClose();
    } catch {
      message.error('Erro ao salvar cliente');
    }
  };

  const handleDelete = async (id) => {
    try {
      await remove(id);
      message.success('Cliente removido');
    } catch {
      message.error('Erro ao remover cliente');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>Clientes (Tenants)</Typography.Title>
          <Typography.Text type="secondary">{tenants.length} cliente{tenants.length !== 1 ? 's' : ''} cadastrado{tenants.length !== 1 ? 's' : ''}</Typography.Text>
        </div>
        <Button type="primary" onClick={handleNew} style={{ background: '#001529' }}>+ Novo Cliente</Button>
      </div>

      <TenantTable
        tenants={tenants}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onViewProducts={(t) => setDrawerTenant(t)}
      />

      <TenantForm open={modalOpen} onClose={handleClose} onSubmit={handleSubmit} initialData={editing} />

      <TenantProductsDrawer
        tenant={drawerTenant}
        open={Boolean(drawerTenant)}
        onClose={() => setDrawerTenant(null)}
      />
    </div>
  );
}
