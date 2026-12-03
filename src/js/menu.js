'use strict';

/// =========================
/// FUNÇÕES
/// =========================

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

/// =========================
/// LANCHES
/// =========================

/// Pizza de Carne de Sol
let pizza_carnedesol = {
    quantidade: 0,
    nome: 'Pizza de Carne de Sol',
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

/// =========================
/// LISTA DE PRODUTOS (após adicionar novos produtos, adicionar na lista abaixo)
/// =========================

const produtos = [
    pizza_carnedesol,
];

/// =========================
/// RECUPERANDO O CARRINHO
/// =========================

const dados_url = new URLSearchParams(window.location.search);

if (dados_url) {
    const produtos_carrinho = dados_url.getAll('itens');

    /// Preenchendo os campos com os dados do carrinho
    for (const produto of produtos) {
        for (const produto_no_carrinho of produtos_carrinho) {
            const [quantidade, nome, preco] =  produto_no_carrinho.split(',');

            if (nome === produto.nome) {
                produto.quantidade = parseInt(quantidade);
                break;
            }
        }
    }

    /// Atualizando a quantidade na tela
    quant_pizza_carnedesol.textContent = pizza_carnedesol.quantidade;
}

/// =========================
/// PREPARANDO O CARRINHO
/// =========================

const carrinho_btn = document.getElementById('carrinho-btn');
carrinho_btn.addEventListener('click', () => {
    let total = 0;
    let produtos_carrinho = "";

    /// Adicionando os produtos no carrinho
    for (const produto of produtos) {
        if (produto.quantidade > 0) {
            produtos_carrinho += `itens=${produto.quantidade},${produto.nome},${produto.preco}&`; /// Adicionando o produto no carrinho
            total += produto.quantidade * produto.preco;
        }
    }

    if (produtos_carrinho.length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }

    window.location.href = `carrinho.html?${produtos_carrinho}total=${total}`;
});


