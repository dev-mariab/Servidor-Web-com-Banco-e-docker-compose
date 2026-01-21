const pool = require('../config/database');

class Produto {
  static async getAll() {
    const result = await pool.query('SELECT * FROM produtos WHERE ativo = true ORDER BY id');
    return result.rows;
  }

  static async getById(id) {
    const result = await pool.query('SELECT * FROM produtos WHERE id = $1 AND ativo = true', [id]);
    return result.rows[0];
  }

  static async create(produto) {
    const { nome, descricao, preco, categoria, estoque, marca, imagem_url } = produto;
    const result = await pool.query(
      `INSERT INTO produtos 
       (nome, descricao, preco, categoria, estoque, marca, imagem_url) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [nome, descricao, preco, categoria, estoque, marca, imagem_url]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      'UPDATE produtos SET ativo = false WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Produto;