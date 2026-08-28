const clienteRepository = require('../repositories/clienteRepository');

const listarClientes = async () => {
    const clientes = await clienteRepository.listarClientes();

    return clientes;
};

const criarCliente = async (cliente) => {
    const novoCliente = await clienteRepository.criarCliente(cliente);

    return novoCliente;
};

module.exports = {
    listarClientes,
    criarCliente
};