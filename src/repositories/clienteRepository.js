const supabase = require('../database/supabase');

const listarClientes = async () => {
    const { data, error } = await supabase
        .from('clientes')
        .select('*');

    if (error) {
        throw error;
    }

    return data;
};

const criarCliente = async (cliente) => {
    const { data, error } = await supabase
        .from('clientes')
        .insert(cliente)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    listarClientes,
    criarCliente
};