const express = require('express');
const pedidoController = require('../controller/pedidoController');

const router = express.Router();

router.get('/', pedidoController.listarPedidos);

router.post('/', pedidoController.criarPedido);

module.exports = router;