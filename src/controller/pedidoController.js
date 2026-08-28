const pedidoService = require('../services/pedidoService');

const listarPedidos = async (req, res) => {
    try {
        const pedidos = await pedidoService.listarPedidos();

        res.json(pedidos);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar pedidos',
            erro: error.message
        });
    }
};

const criarPedido = async (req, res) => {
    try {
        const pedido = await pedidoService.criarPedido(req.body);

        res.status(201).json(pedido);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao criar pedido',
            erro: error.message
        });
    }
};

module.exports = {
    listarPedidos,
    criarPedido
};