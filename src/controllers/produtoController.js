const Produto = require('../models/Produto');

const produtoController = {
  async listarTodos(req, res) {
    try {
      const produtos = await Produto.getAll();
      res.json(produtos);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao listar produtos' });
    }
  },

  async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.getById(id);
      
      if (!produto) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }
      
      res.json(produto);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar produto' });
    }
  },

  async criar(req, res) {
    try {
      const { nome, descricao, preco, categoria, estoque, marca, imagem_url } = req.body;
      
      if (!nome || !preco) {
        return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
      }
      
      const produto = await Produto.create({
        nome,
        descricao: descricao || '',
        preco: parseFloat(preco),
        categoria: categoria || 'Outros',
        estoque: estoque || 0,
        marca: marca || '',
        imagem_url: imagem_url || ''
      });
      
      res.status(201).json(produto);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar produto' });
    }
  },

  async excluir(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.delete(id);
      
      if (!produto) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }
      
      res.json({ message: 'Produto excluído com sucesso', produto });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir produto' });
    }
  }
};

module.exports = produtoController;