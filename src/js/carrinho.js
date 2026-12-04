'use strict';

/// =========================
/// PEGANDO DADOS DO CARRINHO
/// =========================

const dados_url = new URLSearchParams(window.location.search); /// Pega os parâmetros da URL, que contém os produtos do carrinho e o total do pedido

if (dados_url) {
    const produtos_carrinho = dados_url.getAll('itens'); // Array com os produtos do carinho, cada produto é uma string no formato "quantidade,nome,preco"

    const total = dados_url.get('total');

    /// exibindo o carrinho na tela
    const carrinho_content = document.getElementById('carrinho-content');
    
    for (const produto_no_carrinho of produtos_carrinho) {
        const [quantidade, nome, preco] =  produto_no_carrinho.split(',');

        carrinho_content.innerHTML += `<div class="dados"><p>${quantidade}</p><p>${nome}</p><p>R$${preco}</p></div>`
    }

    const total_carrinho = document.getElementById('total-carrinho');
    total_carrinho.innerHTML = `Total: R$ ${total}`;
}

/// =========================
/// RESETANDO O CARRINHO
/// =========================

const restart = document.getElementById('restart');
    restart.addEventListener('click', () => {
        if (confirm('Deseja reiniciar o pedido? Todos os itens do carrinho serão removidos.')) {
            window.location.href = "menu.html";
        }
    });

/// =========================
/// PAGANDO O PEDIDO
/// =========================

const pay = document.getElementById('pay');
    pay.addEventListener('click', () => {
        if (confirm('Deseja pagar o pedido? Se sim, o pedido será pago e você será redirecionado para a página do cardápio.')) {
            window.location.href = "menu.html";
        }
    });

/// =========================
/// VOLTANDO PARA O MENU
/// =========================

const menu_btn = document.getElementById('menu-btn');


menu_btn.addEventListener('click', () => {

    window.location.href = `menu.html?${dados_url}`;
});