const pedidoRepository = require('../repositories/pedidoRepository');

const listarPedidos = async () => {
    const pedidos = await pedidoRepository.listarPedidos();

    return pedidos;
};

const criarPedido = async (pedido) => {
    const novoPedido = await pedidoRepository.criarPedido(pedido);

    return novoPedido;
};

module.exports = {
    listarPedidos,
    criarPedido
};