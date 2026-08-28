const express = require('express');
const clienteController = require('../controller/clienteController');

const router = express.Router();

router.get('/', clienteController.listarClientes);

router.post('/', clienteController.criarCliente);

module.exports = router;