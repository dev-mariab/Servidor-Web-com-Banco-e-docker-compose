const express = require('express');
const cors = require('cors');
const produtosRoutes = require('./routes/produtos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', produtosRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Vendas Online',
    endpoints: {
      listarProdutos: 'GET /api/itens',
      buscarProduto: 'GET /api/itens/:id',
      criarProduto: 'POST /api/itens',
      excluirProduto: 'DELETE /api/itens/:id'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});