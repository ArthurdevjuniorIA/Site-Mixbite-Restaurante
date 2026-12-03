'use strict';

/// =========================
/// PEGANDO DADOS DO CARRINHO
/// =========================

const dados_url = new URLSearchParams(window.location.search);

if (dados_url) {
    const produtos_carrinho = dados_url.getAll('itens');

    const total = dados_url.get('total');
}