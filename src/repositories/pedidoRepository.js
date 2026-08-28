const supabase = require('../database/supabase');

const listarPedidos = async () => {
    const { data, error } = await supabase
        .from('pedidos')
        .select('*');

    if (error) {
        throw error;
    }

    return data;
};

const criarPedido = async (pedido) => {
    const { data, error } = await supabase
        .from('pedidos')
        .insert(pedido)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    listarPedidos,
    criarPedido
};