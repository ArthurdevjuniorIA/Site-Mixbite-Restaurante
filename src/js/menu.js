'use strict';

/// Função para adicionar produto

function adicionar_produto(dicionario, adicionador, removedor, quantidade) {
    if (dicionario.quantidade < 9) {
        dicionario.quantidade += 1;
    };

    if (dicionario.quantidade > 0) {
        removedor.style.color = 'var(--vermelho)';
        removedor.style.borderColor = 'var(--vermelho)';
    }

    if (dicionario.quantidade === 9) {
        adicionador.style.backgroundColor = 'gray';
    }

    quantidade.textContent = dicionario.quantidade;
}

/// Função para remover produto

function remover_produto(dicionario, removedor, adicionador, quantidade) {
    if (dicionario.quantidade > 0) {
        dicionario.quantidade -= 1;
    };

    if (dicionario.quantidade < 9) {
        adicionador.style.backgroundColor = 'var(--vermelho)'
    }

    if (dicionario.quantidade === 0) {
        removedor.style.borderColor = 'gray';
        removedor.style.color = 'gray';
    }

    quantidade.textContent = dicionario.quantidade;
}

/// Pizza de Carne de Sol
pizza_carnedesol = {
    quantidade: 0,
    produto: 'Pizza de Carne de Sol',
    preco: 45.00
};
const quant_pizza_carnedesol = document.getElementById('quant_pizza_carnedesol');

const adicionar_pizza_carnedesol = document.getElementById('adicionar_pizza_carnedesol')
adicionar_pizza_carnedesol.addEventListener('click', () => {
    adicionar_produto(produtos[0], adicionar_pizza_carnedesol, remover_pizza_carnedesol, quant_pizza_carnedesol);
});

const remover_pizza_carnedesol = document.getElementById('remover_pizza_carnedesol')
remover_pizza_carnedesol.addEventListener('click', () => {
    remover_produto(produtos[0], remover_pizza_carnedesol, adicionar_pizza_carnedesol, quant_pizza_carnedesol);
});

/// Lista de produtos (após adicionar novos produtos, adicionar na lista abaixo)
const produtos = [
    pizza_carnedesol,
];