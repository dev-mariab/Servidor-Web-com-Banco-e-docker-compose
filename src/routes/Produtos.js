const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

router.get('/itens', produtoController.listarTodos);          
router.get('/itens/:id', produtoController.buscarPorId);      
router.post('/itens', produtoController.criar);              
router.delete('/itens/:id', produtoController.excluir);      

module.exports = router;