'use strict';

/// Função para adicionar produto

function adicionar_produto(dicionario, adicionador, removedor, quantidade) {
    if (dicionario.quantidade < 99) {
        dicionario.quantidade += 1;
    };

    if (dicionario.quantidade > 0) {
        removedor.style.color = 'var(--vermelho)';
        removedor.style.borderColor = 'var(--vermelho)';
    }

    if (dicionario.quantidade === 99) {
        adicionador.style.backgroundColor = '#00000040';
    }

    quantidade.textContent = pizza_carnedesol.quantidade;
}

/// Função para remover produto

function remover_produto(dicionario, removedor, adicionador, quantidade) {
    if (dicionario.quantidade > 0) {
        dicionario.quantidade -= 1;
    };

    if (dicionario.quantidade < 99) {
        adicionador.style.backgroundColor = 'var(--vermelho)'
    }

    if (dicionario.quantidade === 0) {
        removedor.style.borderColor = '#00000040';
        removedor.style.color = '#00000040';
    }

    quantidade.textContent = pizza_carnedesol.quantidade;
}

// Produto Pizza de Carne de Sol

let pizza_carnedesol = {
    quantidade: 0,
    produto: 'Pizza de Carne de Sol',
    preco: 45.00
};
const quant_pizza_carnedesol = document.getElementById('quant_pizza_carnedesol');

const adicionar_pizza_carnedesol = document.getElementById('adicionar_pizza_carnedesol')
adicionar_pizza_carnedesol.addEventListener('click', () => {
    adicionar_produto(pizza_carnedesol, adicionar_pizza_carnedesol, remover_pizza_carnedesol, quant_pizza_carnedesol);
});

const remover_pizza_carnedesol = document.getElementById('remover_pizza_carnedesol')
remover_pizza_carnedesol.addEventListener('click', () => {
    remover_produto(pizza_carnedesol, remover_pizza_carnedesol, adicionar_pizza_carnedesol, quant_pizza_carnedesol);
});