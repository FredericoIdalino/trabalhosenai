const express = require('express');
const router = express.Router();
const db = require('../database');

// Listar todos
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM clientes ORDER BY created_at DESC').all();
  res.json(rows);
});

// Buscar um
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM clientes WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Cliente não encontrado' });
  res.json(row);
});

// Criar
router.post('/', (req, res) => {
  const { nome, email, telefone, cpf } = req.body;
  if (!nome || !email || !telefone || !cpf)
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  try {
    const result = db
      .prepare('INSERT INTO clientes (nome, email, telefone, cpf) VALUES (?, ?, ?, ?)')
      .run(nome, email, telefone, cpf);
    res.status(201).json({ id: result.lastInsertRowid, nome, email, telefone, cpf });
  } catch {
    res.status(409).json({ error: 'Email ou CPF já cadastrado' });
  }
});

// Atualizar
router.put('/:id', (req, res) => {
  const { nome, email, telefone, cpf } = req.body;
  if (!nome || !email || !telefone || !cpf)
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  try {
    const result = db
      .prepare('UPDATE clientes SET nome=?, email=?, telefone=?, cpf=? WHERE id=?')
      .run(nome, email, telefone, cpf, req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Cliente não encontrado' });
    res.json({ id: Number(req.params.id), nome, email, telefone, cpf });
  } catch {
    res.status(409).json({ error: 'Email ou CPF já cadastrado' });
  }
});

// Deletar
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM clientes WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Cliente não encontrado' });
  res.json({ message: 'Cliente removido com sucesso' });
});

module.exports = router;
