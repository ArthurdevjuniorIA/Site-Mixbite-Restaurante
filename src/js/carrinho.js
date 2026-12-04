'use strict';

/// =========================
/// PEGANDO DADOS DO CARRINHO
/// =========================

const dados_url = new URLSearchParams(window.location.search);
const produtos_carrinho = dados_url.getAll('itens');
const carrinho_content = document.getElementById('carrinho-content');
let totalCentavos = 0;

for (const produto_no_carrinho of produtos_carrinho) {
    let produto;

    if (produto_no_carrinho.startsWith('{')) {
        try {
            produto = JSON.parse(produto_no_carrinho);
        } catch (erro) {
            console.error('Não foi possível ler um produto do carrinho:', erro);
            continue;
        }
    } else {
        const [quantidade, nome, preco] = produto_no_carrinho.split(',');
        produto = { quantidade: Number(quantidade), nome, preco: Number(preco) };
    }

    const quantidade = Number(produto.quantidade);
    const precoCentavos = Math.round(Number(produto.preco) * 100);

    if (!Number.isInteger(quantidade) || quantidade <= 0 ||
        !Number.isFinite(precoCentavos) || precoCentavos < 0 ||
        typeof produto.nome !== 'string') {
        console.error('Produto inválido recebido no carrinho:', produto);
        continue;
    }

    totalCentavos += quantidade * precoCentavos;

    const linha = document.createElement('div');
    linha.className = 'dados';

    const quantidadeElemento = document.createElement('p');
    quantidadeElemento.textContent = quantidade;

    const produtoElemento = document.createElement('div');
    produtoElemento.className = 'produto-carrinho';

    if (typeof produto.imagem === 'string' && produto.imagem.length > 0) {
        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        produtoElemento.appendChild(imagem);
    }

    const nomeElemento = document.createElement('p');
    nomeElemento.textContent = produto.nome;
    produtoElemento.appendChild(nomeElemento);

    const precoElemento = document.createElement('p');
    precoElemento.textContent = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format((precoCentavos * quantidade) / 100);

    linha.append(quantidadeElemento, produtoElemento, precoElemento);
    carrinho_content.appendChild(linha);
}

const total_carrinho = document.getElementById('total-carrinho');
total_carrinho.textContent = `Total: ${new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
}).format(totalCentavos / 100)}`;

/// =========================
/// RESETANDO O CARRINHO
/// =========================

const restart = document.getElementById('restart');
restart.addEventListener('click', () => {
    window.location.href = 'menu.html';
});

/// =========================
/// PAGANDO O PEDIDO
/// =========================

const pay = document.getElementById('pay');
pay.addEventListener('click', () => {
    if (confirm('Deseja pagar o pedido? Se sim, o pedido será pago e você será redirecionado para a página do cardápio.')) {
        window.location.href = 'menu.html';
    }
});

/// =========================
/// VOLTANDO PARA O MENU
/// =========================

const menu_btn = document.getElementById('menu-btn');
menu_btn.addEventListener('click', () => {
    window.location.href = `menu.html?${dados_url}`;
});
