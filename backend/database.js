const Database = require('better-sqlite3');
const db = new Database('clientes.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS clientes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    nome       TEXT    NOT NULL,
    email      TEXT    NOT NULL UNIQUE,
    telefone   TEXT    NOT NULL,
    cpf        TEXT    NOT NULL UNIQUE,
    created_at TEXT    DEFAULT (datetime('now','localtime'))
  )
`);

module.exports = db;
