const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'db',
  database: process.env.DB_NAME || 'vendas_online',
  password: process.env.DB_PASSWORD || '2003',
  port: process.env.DB_PORT || 5432,
});

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(50),
    estoque INTEGER DEFAULT 0,
    marca VARCHAR(50),
    imagem_url TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT true
  );
`;

pool.query(createTableQuery)
  .then(() => console.log('Tabela verificada/criada com sucesso'))
  .catch(err => console.error('Erro ao criar tabela:', err));

module.exports = pool;