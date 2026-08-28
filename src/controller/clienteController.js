const clienteService = require('../services/clienteService');

const listarClientes = async (req, res) => {
    try {
        const clientes = await clienteService.listarClientes();

        res.json(clientes);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar clientes',
            erro: error.message
        });
    }
};

const criarCliente = async (req, res) => {
    try {
        const cliente = await clienteService.criarCliente(req.body);

        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao criar cliente',
            erro: error.message
        });
    }
};

module.exports = {
    listarClientes,
    criarCliente
};