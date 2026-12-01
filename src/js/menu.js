'use strict';

/// Função para adicionar produto

function adicionar_produto(dicionario, adicionador, removedor) {
    if (dicionario.quantidade < 99) {
        dicionario.quantidade += 1;
    };

    if (dicionario.quantidade > 0) {
        removedor.style.backgroundColor = 'var(--vermelho)'
    }

    if (dicionario.quantidade === 99) {
        adicionador.style.backgroundColor = '#00000040';
    }
}

/// Função para remover produto

function remover_produto(dicionario, removedor, adicionador) {
    if (dicionario.quantidade > 0) {
        dicionario.quantidade -= 1;
    };

    if (dicionario.quantidade < 99) {
        adicionador.style.backgroundColor = 'var(--vermelho)'
    }

    if (dicionario.quantidade === 0) {
        removedor.style.backgroundColor = '#00000040';
    }
}

// Produto Pizza de Carne de Sol

const adicionar_pizza_carnedesol = document.getElementById('adicionar_pizza_carnedesol')
const remover_pizza_carnedesol = document.getElementById('remover_pizza_carnedesol')
let pizza_carnedesol = {
    quantidade: 0,
    produto: 'Pizza de Carne de Sol',
    preco: 45.00
};
const quant_pizza_carnedesol = document.getElementById('quant_pizza_carnedesol').innerHTML = dicionario.quantidade;