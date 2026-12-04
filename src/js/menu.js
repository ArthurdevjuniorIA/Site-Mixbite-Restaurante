'use strict';

/// =========================
/// FUNÇÕES
/// =========================

/// Função para adicionar produto

function adicionar_produto(dicionario, adicionador, removedor, quantidade) {
    if (dicionario.quantidade < 9) {
        dicionario.quantidade += 1;
    };

    const imagem = adicionador.closest('.lanche').querySelector('.img-card');
    dicionario.imagem = imagem.getAttribute('src');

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

/// Pizza de Calabresa
let pizza_calabresa = {
    quantidade: 0,
    nome: 'Calabresa',
    preco: 45.00
};
const quant_pizza_calabresa = document.getElementById('quant_pizza_calabresa');

const adicionar_pizza_calabresa = document.getElementById('adicionar_pizza_calabresa')
adicionar_pizza_calabresa.addEventListener('click', () => {
    adicionar_produto(pizza_calabresa, adicionar_pizza_calabresa, remover_pizza_calabresa, quant_pizza_calabresa);
});

const remover_pizza_calabresa = document.getElementById('remover_pizza_calabresa')
remover_pizza_calabresa.addEventListener('click', () => {
    remover_produto(pizza_calabresa, remover_pizza_calabresa, adicionar_pizza_calabresa, quant_pizza_calabresa);
});

/// Pizza de Camarão
let pizza_camarao = {
    quantidade: 0,
    nome: 'Camarão',
    preco: 35.00
};
const quant_pizza_camarao = document.getElementById('quant_pizza_camarao');

const adicionar_pizza_camarao = document.getElementById('adicionar_pizza_camarao')
adicionar_pizza_camarao.addEventListener('click', () => {
    adicionar_produto(pizza_camarao, adicionar_pizza_camarao, remover_pizza_camarao, quant_pizza_camarao);
});

const remover_pizza_camarao = document.getElementById('remover_pizza_camarao')
remover_pizza_camarao.addEventListener('click', () => {
    remover_produto(pizza_camarao, remover_pizza_camarao, adicionar_pizza_camarao, quant_pizza_camarao);
});

/// Pizza de Frango
let pizza_frango = {
    quantidade: 0,
    nome: 'Frango',
    preco: 35.00
};
const quant_pizza_frango = document.getElementById('quant_pizza_frango');

const adicionar_pizza_frango = document.getElementById('adicionar_pizza_frango')
adicionar_pizza_frango.addEventListener('click', () => {
    adicionar_produto(pizza_frango, adicionar_pizza_frango, remover_pizza_frango, quant_pizza_frango);
});

const remover_pizza_frango = document.getElementById('remover_pizza_frango')
remover_pizza_frango.addEventListener('click', () => {
    remover_produto(pizza_frango, remover_pizza_frango, adicionar_pizza_frango, quant_pizza_frango);
});

/// Pizza de Presunto
let pizza_presunto = {
    quantidade: 0,
    nome: 'Presunto',
    preco: 30.00
};
const quant_pizza_presunto = document.getElementById('quant_pizza_presunto');

const adicionar_pizza_presunto = document.getElementById('adicionar_pizza_presunto')
adicionar_pizza_presunto.addEventListener('click', () => {
    adicionar_produto(pizza_presunto, adicionar_pizza_presunto, remover_pizza_presunto, quant_pizza_presunto);
});

const remover_pizza_presunto = document.getElementById('remover_pizza_presunto')
remover_pizza_presunto.addEventListener('click', () => {
    remover_produto(pizza_presunto, remover_pizza_presunto, adicionar_pizza_presunto, quant_pizza_presunto);
});

/// Pizza Marguerita
let pizza_marguerita = {
    quantidade: 0,
    nome: 'Marguerita',
    preco: 30.00
};
const quant_pizza_marguerita = document.getElementById('quant_pizza_marguerita');

const adicionar_pizza_marguerita = document.getElementById('adicionar_pizza_marguerita')
adicionar_pizza_marguerita.addEventListener('click', () => {
    adicionar_produto(pizza_marguerita, adicionar_pizza_marguerita, remover_pizza_marguerita, quant_pizza_marguerita);
});

const remover_pizza_marguerita = document.getElementById('remover_pizza_marguerita')
remover_pizza_marguerita.addEventListener('click', () => {
    remover_produto(pizza_marguerita, remover_pizza_marguerita, adicionar_pizza_marguerita, quant_pizza_marguerita);
});

/// Pizza de Brigadeiro
let pizza_brigadeiro = {
    quantidade: 0,
    nome: 'Brigadeiro',
    preco: 25.00
};
const quant_pizza_brigadeiro = document.getElementById('quant_pizza_brigadeiro');

const adicionar_pizza_brigadeiro = document.getElementById('adicionar_pizza_brigadeiro')
adicionar_pizza_brigadeiro.addEventListener('click', () => {
    adicionar_produto(pizza_brigadeiro, adicionar_pizza_brigadeiro, remover_pizza_brigadeiro, quant_pizza_brigadeiro);
});

const remover_pizza_brigadeiro = document.getElementById('remover_pizza_brigadeiro')
remover_pizza_brigadeiro.addEventListener('click', () => {
    remover_produto(pizza_brigadeiro, remover_pizza_brigadeiro, adicionar_pizza_brigadeiro, quant_pizza_brigadeiro);
});

/// Pizza Sensação
let pizza_sensacao = {
    quantidade: 0,
    nome: 'Sensação',
    preco: 25.00
};
const quant_pizza_sensacao = document.getElementById('quant_pizza_sensacao');

const adicionar_pizza_sensacao = document.getElementById('adicionar_pizza_sensacao')
adicionar_pizza_sensacao.addEventListener('click', () => {
    adicionar_produto(pizza_sensacao, adicionar_pizza_sensacao, remover_pizza_sensacao, quant_pizza_sensacao);
});

const remover_pizza_sensacao = document.getElementById('remover_pizza_sensacao')
remover_pizza_sensacao.addEventListener('click', () => {
    remover_produto(pizza_sensacao, remover_pizza_sensacao, adicionar_pizza_sensacao, quant_pizza_sensacao);
});

/// Pizza de Banana e Canela
let pizza_banana_canela = {
    quantidade: 0,
    nome: 'Banana e Canela',
    preco: 25.00
};
const quant_pizza_banana_canela = document.getElementById('quant_pizza_banana_canela');

const adicionar_pizza_banana_canela = document.getElementById('adicionar_pizza_banana_canela')
adicionar_pizza_banana_canela.addEventListener('click', () => {
    adicionar_produto(pizza_banana_canela, adicionar_pizza_banana_canela, remover_pizza_banana_canela, quant_pizza_banana_canela);
});

const remover_pizza_banana_canela = document.getElementById('remover_pizza_banana_canela')
remover_pizza_banana_canela.addEventListener('click', () => {
    remover_produto(pizza_banana_canela, remover_pizza_banana_canela, adicionar_pizza_banana_canela, quant_pizza_banana_canela);
});

/// Pizza de Romeu e Julieta
let pizza_romeu_julieta = {
    quantidade: 0,
    nome: 'Romeu e Julieta',
    preco: 25.00
};
const quant_pizza_romeu_julieta = document.getElementById('quant_pizza_romeu_julieta');

const adicionar_pizza_romeu_julieta = document.getElementById('adicionar_pizza_romeu_julieta')
adicionar_pizza_romeu_julieta.addEventListener('click', () => {
    adicionar_produto(pizza_romeu_julieta, adicionar_pizza_romeu_julieta, remover_pizza_romeu_julieta, quant_pizza_romeu_julieta);
});

const remover_pizza_romeu_julieta = document.getElementById('remover_pizza_romeu_julieta')
remover_pizza_romeu_julieta.addEventListener('click', () => {
    remover_produto(pizza_romeu_julieta, remover_pizza_romeu_julieta, adicionar_pizza_romeu_julieta, quant_pizza_romeu_julieta);
});

/// Pizza de Prestígio
let pizza_prestigio = {
    quantidade: 0,
    nome: 'Prestígio',
    preco: 25.00
};
const quant_pizza_prestigio = document.getElementById('quant_pizza_prestigio');

const adicionar_pizza_prestigio = document.getElementById('adicionar_pizza_prestigio')
adicionar_pizza_prestigio.addEventListener('click', () => {
    adicionar_produto(pizza_prestigio, adicionar_pizza_prestigio, remover_pizza_prestigio, quant_pizza_prestigio);
});

const remover_pizza_prestigio = document.getElementById('remover_pizza_prestigio')
remover_pizza_prestigio.addEventListener('click', () => {
    remover_produto(pizza_prestigio, remover_pizza_prestigio, adicionar_pizza_prestigio, quant_pizza_prestigio);
});

/// Pizza de Doce de Leite
let pizza_doce_de_leite = {
    quantidade: 0,
    nome: 'Doce de Leite',
    preco: 25.00
};
const quant_pizza_doce_de_leite = document.getElementById('quant_pizza_doce_de_leite');

const adicionar_pizza_doce_de_leite = document.getElementById('adicionar_pizza_doce_de_leite')
adicionar_pizza_doce_de_leite.addEventListener('click', () => {
    adicionar_produto(pizza_doce_de_leite, adicionar_pizza_doce_de_leite, remover_pizza_doce_de_leite, quant_pizza_doce_de_leite);
});

const remover_pizza_doce_de_leite = document.getElementById('remover_pizza_doce_de_leite')
remover_pizza_doce_de_leite.addEventListener('click', () => {
    remover_produto(pizza_doce_de_leite, remover_pizza_doce_de_leite, adicionar_pizza_doce_de_leite, quant_pizza_doce_de_leite);
});

/// Hambúrguer Clássico
let burguer_classico = {
    quantidade: 0,
    nome: 'Clássico',
    preco: 24.00
};
const quant_burguer_classico = document.getElementById('quant_burguer_classico');

const adicionar_burguer_classico = document.getElementById('adicionar_burguer_classico')
adicionar_burguer_classico.addEventListener('click', () => {
    adicionar_produto(burguer_classico, adicionar_burguer_classico, remover_burguer_classico, quant_burguer_classico);
});

const remover_burguer_classico = document.getElementById('remover_burguer_classico')
remover_burguer_classico.addEventListener('click', () => {
    remover_produto(burguer_classico, remover_burguer_classico, adicionar_burguer_classico, quant_burguer_classico);
});

/// Hambúrguer de Bacon
let burguer_bacon = {
    quantidade: 0,
    nome: 'Bacon',
    preco: 29.00
};
const quant_burguer_bacon = document.getElementById('quant_burguer_bacon');

const adicionar_burguer_bacon = document.getElementById('adicionar_burguer_bacon')
adicionar_burguer_bacon.addEventListener('click', () => {
    adicionar_produto(burguer_bacon, adicionar_burguer_bacon, remover_burguer_bacon, quant_burguer_bacon);
});

const remover_burguer_bacon = document.getElementById('remover_burguer_bacon')
remover_burguer_bacon.addEventListener('click', () => {
    remover_produto(burguer_bacon, remover_burguer_bacon, adicionar_burguer_bacon, quant_burguer_bacon);
});

/// Hambúrguer Barbecue
let burguer_barbecue = {
    quantidade: 0,
    nome: 'Barbecue',
    preco: 32.00
};
const quant_burguer_barbecue = document.getElementById('quant_burguer_barbecue');

const adicionar_burguer_barbecue = document.getElementById('adicionar_burguer_barbecue')
adicionar_burguer_barbecue.addEventListener('click', () => {
    adicionar_produto(burguer_barbecue, adicionar_burguer_barbecue, remover_burguer_barbecue, quant_burguer_barbecue);
});

const remover_burguer_barbecue = document.getElementById('remover_burguer_barbecue')
remover_burguer_barbecue.addEventListener('click', () => {
    remover_produto(burguer_barbecue, remover_burguer_barbecue, adicionar_burguer_barbecue, quant_burguer_barbecue);
});

/// Hambúrguer Picante
let burguer_picante = {
    quantidade: 0,
    nome: 'Picante',
    preco: 28.00
};
const quant_burguer_picante = document.getElementById('quant_burguer_picante');

const adicionar_burguer_picante = document.getElementById('adicionar_burguer_picante')
adicionar_burguer_picante.addEventListener('click', () => {
    adicionar_produto(burguer_picante, adicionar_burguer_picante, remover_burguer_picante, quant_burguer_picante);
});

const remover_burguer_picante = document.getElementById('remover_burguer_picante')
remover_burguer_picante.addEventListener('click', () => {
    remover_produto(burguer_picante, remover_burguer_picante, adicionar_burguer_picante, quant_burguer_picante);
});

/// Hambúrguer de Frango
let burguer_frango = {
    quantidade: 0,
    nome: 'Frango',
    preco: 24.00
};
const quant_burguer_frango = document.getElementById('quant_burguer_frango');

const adicionar_burguer_frango = document.getElementById('adicionar_burguer_frango')
adicionar_burguer_frango.addEventListener('click', () => {
    adicionar_produto(burguer_frango, adicionar_burguer_frango, remover_burguer_frango, quant_burguer_frango);
});

const remover_burguer_frango = document.getElementById('remover_burguer_frango')
remover_burguer_frango.addEventListener('click', () => {
    remover_produto(burguer_frango, remover_burguer_frango, adicionar_burguer_frango, quant_burguer_frango);
});

/// Hambúrguer Veggie
let burguer_veggie = {
    quantidade: 0,
    nome: 'Veggie',
    preco: 27.00
};
const quant_burguer_veggie = document.getElementById('quant_burguer_veggie');

const adicionar_burguer_veggie = document.getElementById('adicionar_burguer_veggie')
adicionar_burguer_veggie.addEventListener('click', () => {
    adicionar_produto(burguer_veggie, adicionar_burguer_veggie, remover_burguer_veggie, quant_burguer_veggie);
});

const remover_burguer_veggie = document.getElementById('remover_burguer_veggie')
remover_burguer_veggie.addEventListener('click', () => {
    remover_produto(burguer_veggie, remover_burguer_veggie, adicionar_burguer_veggie, quant_burguer_veggie);
});

/// Pastel de Carne
let pastel_classico = {
    quantidade: 0,
    nome: 'Carne',
    preco: 10.00
};
const quant_pastel_classico = document.getElementById('quant_pastel_classico');

const adicionar_pastel_classico = document.getElementById('adicionar_pastel_classico')
adicionar_pastel_classico.addEventListener('click', () => {
    adicionar_produto(pastel_classico, adicionar_pastel_classico, remover_pastel_classico, quant_pastel_classico);
});

const remover_pastel_classico = document.getElementById('remover_pastel_classico')
remover_pastel_classico.addEventListener('click', () => {
    remover_produto(pastel_classico, remover_pastel_classico, adicionar_pastel_classico, quant_pastel_classico);
});

/// Pastel de Queijo
let pastel_queijo = {
    quantidade: 0,
    nome: 'Queijo',
    preco: 9.00
};
const quant_pastel_queijo = document.getElementById('quant_pastel_queijo');

const adicionar_pastel_queijo = document.getElementById('adicionar_pastel_queijo')
adicionar_pastel_queijo.addEventListener('click', () => {
    adicionar_produto(pastel_queijo, adicionar_pastel_queijo, remover_pastel_queijo, quant_pastel_queijo);
});

const remover_pastel_queijo = document.getElementById('remover_pastel_queijo')
remover_pastel_queijo.addEventListener('click', () => {
    remover_produto(pastel_queijo, remover_pastel_queijo, adicionar_pastel_queijo, quant_pastel_queijo);
});

/// Pastel de Frango
let pastel_frango = {
    quantidade: 0,
    nome: 'Frango',
    preco: 12.00
};
const quant_pastel_frango = document.getElementById('quant_pastel_frango');

const adicionar_pastel_frango = document.getElementById('adicionar_pastel_frango')
adicionar_pastel_frango.addEventListener('click', () => {
    adicionar_produto(pastel_frango, adicionar_pastel_frango, remover_pastel_frango, quant_pastel_frango);
});

const remover_pastel_frango = document.getElementById('remover_pastel_frango')
remover_pastel_frango.addEventListener('click', () => {
    remover_produto(pastel_frango, remover_pastel_frango, adicionar_pastel_frango, quant_pastel_frango);
});

/// Pastel de Calabresa
let pastel_calabresa = {
    quantidade: 0,
    nome: 'Calabresa',
    preco: 11.00
};
const quant_pastel_calabresa = document.getElementById('quant_pastel_calabresa');

const adicionar_pastel_calabresa = document.getElementById('adicionar_pastel_calabresa')
adicionar_pastel_calabresa.addEventListener('click', () => {
    adicionar_produto(pastel_calabresa, adicionar_pastel_calabresa, remover_pastel_calabresa, quant_pastel_calabresa);
});

const remover_pastel_calabresa = document.getElementById('remover_pastel_calabresa')
remover_pastel_calabresa.addEventListener('click', () => {
    remover_produto(pastel_calabresa, remover_pastel_calabresa, adicionar_pastel_calabresa, quant_pastel_calabresa);
});

/// Pastel de Palmito
let pastel_palmito = {
    quantidade: 0,
    nome: 'Palmito',
    preco: 12.00
};
const quant_pastel_palmito = document.getElementById('quant_pastel_palmito');

const adicionar_pastel_palmito = document.getElementById('adicionar_pastel_palmito')
adicionar_pastel_palmito.addEventListener('click', () => {
    adicionar_produto(pastel_palmito, adicionar_pastel_palmito, remover_pastel_palmito, quant_pastel_palmito);
});

const remover_pastel_palmito = document.getElementById('remover_pastel_palmito')
remover_pastel_palmito.addEventListener('click', () => {
    remover_produto(pastel_palmito, remover_pastel_palmito, adicionar_pastel_palmito, quant_pastel_palmito);
});

/// Pastel de Pizza
let pastel_pizza = {
    quantidade: 0,
    nome: 'Pizza',
    preco: 11.00
};
const quant_pastel_pizza = document.getElementById('quant_pastel_pizza');

const adicionar_pastel_pizza = document.getElementById('adicionar_pastel_pizza')
adicionar_pastel_pizza.addEventListener('click', () => {
    adicionar_produto(pastel_pizza, adicionar_pastel_pizza, remover_pastel_pizza, quant_pastel_pizza);
});

const remover_pastel_pizza = document.getElementById('remover_pastel_pizza')
remover_pastel_pizza.addEventListener('click', () => {
    remover_produto(pastel_pizza, remover_pastel_pizza, adicionar_pastel_pizza, quant_pastel_pizza);
});

/// Milk-shake de Morango
let shake_morango = {
    quantidade: 0,
    nome: 'Morango',
    preco: 18.00
};
const quant_shake_morango = document.getElementById('quant_shake_morango');

const adicionar_shake_morango = document.getElementById('adicionar_shake_morango')
adicionar_shake_morango.addEventListener('click', () => {
    adicionar_produto(shake_morango, adicionar_shake_morango, remover_shake_morango, quant_shake_morango);
});

const remover_shake_morango = document.getElementById('remover_shake_morango')
remover_shake_morango.addEventListener('click', () => {
    remover_produto(shake_morango, remover_shake_morango, adicionar_shake_morango, quant_shake_morango);
});

/// Milk-shake de Chocolate
let shake_chocolate = {
    quantidade: 0,
    nome: 'Chocolate',
    preco: 20.00
};
const quant_shake_chocolate = document.getElementById('quant_shake_chocolate');

const adicionar_shake_chocolate = document.getElementById('adicionar_shake_chocolate')
adicionar_shake_chocolate.addEventListener('click', () => {
    adicionar_produto(shake_chocolate, adicionar_shake_chocolate, remover_shake_chocolate, quant_shake_chocolate);
});

const remover_shake_chocolate = document.getElementById('remover_shake_chocolate')
remover_shake_chocolate.addEventListener('click', () => {
    remover_produto(shake_chocolate, remover_shake_chocolate, adicionar_shake_chocolate, quant_shake_chocolate);
});

/// Milk-shake de Baunilha
let shake_baunilha = {
    quantidade: 0,
    nome: 'Baunilha',
    preco: 18.00
};
const quant_shake_baunilha = document.getElementById('quant_shake_baunilha');

const adicionar_shake_baunilha = document.getElementById('adicionar_shake_baunilha')
adicionar_shake_baunilha.addEventListener('click', () => {
    adicionar_produto(shake_baunilha, adicionar_shake_baunilha, remover_shake_baunilha, quant_shake_baunilha);
});

const remover_shake_baunilha = document.getElementById('remover_shake_baunilha')
remover_shake_baunilha.addEventListener('click', () => {
    remover_produto(shake_baunilha, remover_shake_baunilha, adicionar_shake_baunilha, quant_shake_baunilha);
});

/// Milk-shake de Oreo
let shake_oreo = {
    quantidade: 0,
    nome: 'Oreo',
    preco: 22.00
};
const quant_shake_oreo = document.getElementById('quant_shake_oreo');

const adicionar_shake_oreo = document.getElementById('adicionar_shake_oreo')
adicionar_shake_oreo.addEventListener('click', () => {
    adicionar_produto(shake_oreo, adicionar_shake_oreo, remover_shake_oreo, quant_shake_oreo);
});

const remover_shake_oreo = document.getElementById('remover_shake_oreo')
remover_shake_oreo.addEventListener('click', () => {
    remover_produto(shake_oreo, remover_shake_oreo, adicionar_shake_oreo, quant_shake_oreo);
});

/// Milk-shake de Caramelo
let shake_caramelo = {
    quantidade: 0,
    nome: 'Caramelo',
    preco: 20.00
};
const quant_shake_caramelo = document.getElementById('quant_shake_caramelo');

const adicionar_shake_caramelo = document.getElementById('adicionar_shake_caramelo')
adicionar_shake_caramelo.addEventListener('click', () => {
    adicionar_produto(shake_caramelo, adicionar_shake_caramelo, remover_shake_caramelo, quant_shake_caramelo);
});

const remover_shake_caramelo = document.getElementById('remover_shake_caramelo')
remover_shake_caramelo.addEventListener('click', () => {
    remover_produto(shake_caramelo, remover_shake_caramelo, adicionar_shake_caramelo, quant_shake_caramelo);
});

/// Milk-shake de Paçoca
let shake_pacoca = {
    quantidade: 0,
    nome: 'Paçoca',
    preco: 22.00
};
const quant_shake_pacoca = document.getElementById('quant_shake_pacoca');

const adicionar_shake_pacoca = document.getElementById('adicionar_shake_pacoca')
adicionar_shake_pacoca.addEventListener('click', () => {
    adicionar_produto(shake_pacoca, adicionar_shake_pacoca, remover_shake_pacoca, quant_shake_pacoca);
});

const remover_shake_pacoca = document.getElementById('remover_shake_pacoca')
remover_shake_pacoca.addEventListener('click', () => {
    remover_produto(shake_pacoca, remover_shake_pacoca, adicionar_shake_pacoca, quant_shake_pacoca);
});

/// Água Mineral
let agua_mineral = {
    quantidade: 0,
    nome: 'Água Mineral',
    preco: 3.50
};
const quant_agua_mineral = document.getElementById('quant_agua_mineral');

const adicionar_agua_mineral = document.getElementById('adicionar_agua_mineral')
adicionar_agua_mineral.addEventListener('click', () => {
    adicionar_produto(agua_mineral, adicionar_agua_mineral, remover_agua_mineral, quant_agua_mineral);
});

const remover_agua_mineral = document.getElementById('remover_agua_mineral')
remover_agua_mineral.addEventListener('click', () => {
    remover_produto(agua_mineral, remover_agua_mineral, adicionar_agua_mineral, quant_agua_mineral);
});

/// Coca-Cola
let coca_cola = {
    quantidade: 0,
    nome: 'Coca-Cola',
    preco: 6.00
};
const quant_coca_cola = document.getElementById('quant_coca_cola');

const adicionar_coca_cola = document.getElementById('adicionar_coca_cola')
adicionar_coca_cola.addEventListener('click', () => {
    adicionar_produto(coca_cola, adicionar_coca_cola, remover_coca_cola, quant_coca_cola);
});

const remover_coca_cola = document.getElementById('remover_coca_cola')
remover_coca_cola.addEventListener('click', () => {
    remover_produto(coca_cola, remover_coca_cola, adicionar_coca_cola, quant_coca_cola);
});

/// Guaraná
let guarana = {
    quantidade: 0,
    nome: 'Guaraná',
    preco: 5.00
};
const quant_guarana = document.getElementById('quant_guarana');

const adicionar_guarana = document.getElementById('adicionar_guarana')
adicionar_guarana.addEventListener('click', () => {
    adicionar_produto(guarana, adicionar_guarana, remover_guarana, quant_guarana);
});

const remover_guarana = document.getElementById('remover_guarana')
remover_guarana.addEventListener('click', () => {
    remover_produto(guarana, remover_guarana, adicionar_guarana, quant_guarana);
});

/// Fanta Laranja
let fanta_laranja = {
    quantidade: 0,
    nome: 'Fanta Laranja',
    preco: 5.00
};
const quant_fanta_laranja = document.getElementById('quant_fanta_laranja');

const adicionar_fanta_laranja = document.getElementById('adicionar_fanta_laranja')
adicionar_fanta_laranja.addEventListener('click', () => {
    adicionar_produto(fanta_laranja, adicionar_fanta_laranja, remover_fanta_laranja, quant_fanta_laranja);
});

const remover_fanta_laranja = document.getElementById('remover_fanta_laranja')
remover_fanta_laranja.addEventListener('click', () => {
    remover_produto(fanta_laranja, remover_fanta_laranja, adicionar_fanta_laranja, quant_fanta_laranja);
});

/// Fanta Uva
let fanta_uva = {
    quantidade: 0,
    nome: 'Fanta Uva',
    preco: 5.00
};
const quant_fanta_uva = document.getElementById('quant_fanta_uva');

const adicionar_fanta_uva = document.getElementById('adicionar_fanta_uva')
adicionar_fanta_uva.addEventListener('click', () => {
    adicionar_produto(fanta_uva, adicionar_fanta_uva, remover_fanta_uva, quant_fanta_uva);
});

const remover_fanta_uva = document.getElementById('remover_fanta_uva')
remover_fanta_uva.addEventListener('click', () => {
    remover_produto(fanta_uva, remover_fanta_uva, adicionar_fanta_uva, quant_fanta_uva);
});

/// Pepsi
let pepsi = {
    quantidade: 0,
    nome: 'Pepsi',
    preco: 5.50
};
const quant_pepsi = document.getElementById('quant_pepsi');

const adicionar_pepsi = document.getElementById('adicionar_pepsi')
adicionar_pepsi.addEventListener('click', () => {
    adicionar_produto(pepsi, adicionar_pepsi, remover_pepsi, quant_pepsi);
});

const remover_pepsi = document.getElementById('remover_pepsi')
remover_pepsi.addEventListener('click', () => {
    remover_produto(pepsi, remover_pepsi, adicionar_pepsi, quant_pepsi);
});

/// Combo 1
let combo_1 = {
    quantidade: 0,
    nome: 'Hambúrguer Clássico com Milkshake de Morango.',
    preco: 39.90
};
const quant_combo_1 = document.getElementById('quant_combo_1');

const adicionar_combo_1 = document.getElementById('adicionar_combo_1')
adicionar_combo_1.addEventListener('click', () => {
    adicionar_produto(combo_1, adicionar_combo_1, remover_combo_1, quant_combo_1);
});

const remover_combo_1 = document.getElementById('remover_combo_1')
remover_combo_1.addEventListener('click', () => {
    remover_produto(combo_1, remover_combo_1, adicionar_combo_1, quant_combo_1);
});

/// Combo 2
let combo_2 = {
    quantidade: 0,
    nome: 'Hambúrguer Clássico com Milkshake de Baunilha.',
    preco: 34.90
};
const quant_combo_2 = document.getElementById('quant_combo_2');

const adicionar_combo_2 = document.getElementById('adicionar_combo_2')
adicionar_combo_2.addEventListener('click', () => {
    adicionar_produto(combo_2, adicionar_combo_2, remover_combo_2, quant_combo_2);
});

const remover_combo_2 = document.getElementById('remover_combo_2')
remover_combo_2.addEventListener('click', () => {
    remover_produto(combo_2, remover_combo_2, adicionar_combo_2, quant_combo_2);
});

/// Combo 3
let combo_3 = {
    quantidade: 0,
    nome: 'Pizza de Calabresa com Milkshake de Chocolate.',
    preco: 49.90
};
const quant_combo_3 = document.getElementById('quant_combo_3');

const adicionar_combo_3 = document.getElementById('adicionar_combo_3')
adicionar_combo_3.addEventListener('click', () => {
    adicionar_produto(combo_3, adicionar_combo_3, remover_combo_3, quant_combo_3);
});

const remover_combo_3 = document.getElementById('remover_combo_3')
remover_combo_3.addEventListener('click', () => {
    remover_produto(combo_3, remover_combo_3, adicionar_combo_3, quant_combo_3);
});

/// Combo 4
let combo_4 = {
    quantidade: 0,
    nome: 'Pizza de chocolate e Hambúrguer de bacon com Coca Gelada.',
    preco: 44.90
};
const quant_combo_4 = document.getElementById('quant_combo_4');

const adicionar_combo_4 = document.getElementById('adicionar_combo_4')
adicionar_combo_4.addEventListener('click', () => {
    adicionar_produto(combo_4, adicionar_combo_4, remover_combo_4, quant_combo_4);
});

const remover_combo_4 = document.getElementById('remover_combo_4')
remover_combo_4.addEventListener('click', () => {
    remover_produto(combo_4, remover_combo_4, adicionar_combo_4, quant_combo_4);
});

/// Combo 5
let combo_5 = {
    quantidade: 0,
    nome: 'Pastel de Carne com Pepsi Gelada.',
    preco: 19.90
};
const quant_combo_5 = document.getElementById('quant_combo_5');

const adicionar_combo_5 = document.getElementById('adicionar_combo_5')
adicionar_combo_5.addEventListener('click', () => {
    adicionar_produto(combo_5, adicionar_combo_5, remover_combo_5, quant_combo_5);
});

const remover_combo_5 = document.getElementById('remover_combo_5')
remover_combo_5.addEventListener('click', () => {
    remover_produto(combo_5, remover_combo_5, adicionar_combo_5, quant_combo_5);
});

/// Combo 6
let combo_6 = {
    quantidade: 0,
    nome: 'Pastel de Frango com Milkshake de Morango.',
    preco: 24.90
};
const quant_combo_6 = document.getElementById('quant_combo_6');

const adicionar_combo_6 = document.getElementById('adicionar_combo_6')
adicionar_combo_6.addEventListener('click', () => {
    adicionar_produto(combo_6, adicionar_combo_6, remover_combo_6, quant_combo_6);
});

const remover_combo_6 = document.getElementById('remover_combo_6')
remover_combo_6.addEventListener('click', () => {
    remover_produto(combo_6, remover_combo_6, adicionar_combo_6, quant_combo_6);
});

/// =========================
/// LISTA DE PRODUTOS (após adicionar novos produtos, adicionar na lista abaixo)
/// =========================

const produtos = [
    pizza_carnedesol,
    pizza_calabresa,
    pizza_camarao,
    pizza_frango,
    pizza_presunto,
    pizza_marguerita,
    pizza_brigadeiro,
    pizza_sensacao,
    pizza_banana_canela,
    pizza_romeu_julieta,
    pizza_prestigio,
    pizza_doce_de_leite,
    burguer_classico,
    burguer_bacon,
    burguer_barbecue,
    burguer_picante,
    burguer_frango,
    burguer_veggie,
    pastel_classico,
    pastel_queijo,
    pastel_frango,
    pastel_calabresa,
    pastel_palmito,
    pastel_pizza,
    shake_morango,
    shake_chocolate,
    shake_baunilha,
    shake_oreo,
    shake_caramelo,
    shake_pacoca,
    agua_mineral,
    coca_cola,
    guarana,
    fanta_laranja,
    fanta_uva,
    pepsi,
    combo_1,
    combo_2,
    combo_3,
    combo_4,
    combo_5,
    combo_6
];

/// =========================
/// RECUPERANDO O CARRINHO
/// =========================

const dados_url = new URLSearchParams(window.location.search);

const produtos_carrinho = dados_url.getAll('itens');

/// Preenchendo os campos com os dados do carrinho
for (const produto_no_carrinho of produtos_carrinho) {
    let item;

    if (produto_no_carrinho.startsWith('{')) {
        try {
            item = JSON.parse(produto_no_carrinho);
        } catch (erro) {
            console.error('Não foi possível ler um produto do carrinho:', erro);
            continue;
        }
    }

    if (!item) {
        const [quantidade, nome, preco] = produto_no_carrinho.split(',');
        item = { quantidade: Number(quantidade), nome, preco: Number(preco) };
    }

    const produto = produtos.find(produto =>
        produto.nome === item.nome && produto.preco === Number(item.preco)
    );

    if (produto && Number.isInteger(Number(item.quantidade)) && Number(item.quantidade) > 0) {
        produto.quantidade = Math.min(Number(item.quantidade), 9);
        produto.imagem = item.imagem;
    }
}

if (produtos_carrinho.length > 0) {
    /// Atualizando a quantidade na tela
    quant_pizza_carnedesol.textContent = pizza_carnedesol.quantidade;
    quant_pizza_calabresa.textContent = pizza_calabresa.quantidade;
    quant_pizza_camarao.textContent = pizza_camarao.quantidade;
    quant_pizza_frango.textContent = pizza_frango.quantidade;
    quant_pizza_presunto.textContent = pizza_presunto.quantidade;
    quant_pizza_marguerita.textContent = pizza_marguerita.quantidade;
    quant_pizza_brigadeiro.textContent = pizza_brigadeiro.quantidade;
    quant_pizza_sensacao.textContent = pizza_sensacao.quantidade;
    quant_pizza_banana_canela.textContent = pizza_banana_canela.quantidade;
    quant_pizza_romeu_julieta.textContent = pizza_romeu_julieta.quantidade;
    quant_pizza_prestigio.textContent = pizza_prestigio.quantidade;
    quant_pizza_doce_de_leite.textContent = pizza_doce_de_leite.quantidade;
    quant_burguer_classico.textContent = burguer_classico.quantidade;
    quant_burguer_bacon.textContent = burguer_bacon.quantidade;
    quant_burguer_barbecue.textContent = burguer_barbecue.quantidade;
    quant_burguer_picante.textContent = burguer_picante.quantidade;
    quant_burguer_frango.textContent = burguer_frango.quantidade;
    quant_burguer_veggie.textContent = burguer_veggie.quantidade;
    quant_pastel_classico.textContent = pastel_classico.quantidade;
    quant_pastel_queijo.textContent = pastel_queijo.quantidade;
    quant_pastel_frango.textContent = pastel_frango.quantidade;
    quant_pastel_calabresa.textContent = pastel_calabresa.quantidade;
    quant_pastel_palmito.textContent = pastel_palmito.quantidade;
    quant_pastel_pizza.textContent = pastel_pizza.quantidade;
    quant_shake_morango.textContent = shake_morango.quantidade;
    quant_shake_chocolate.textContent = shake_chocolate.quantidade;
    quant_shake_baunilha.textContent = shake_baunilha.quantidade;
    quant_shake_oreo.textContent = shake_oreo.quantidade;
    quant_shake_caramelo.textContent = shake_caramelo.quantidade;
    quant_shake_pacoca.textContent = shake_pacoca.quantidade;
    quant_agua_mineral.textContent = agua_mineral.quantidade;
    quant_coca_cola.textContent = coca_cola.quantidade;
    quant_guarana.textContent = guarana.quantidade;
    quant_fanta_laranja.textContent = fanta_laranja.quantidade;
    quant_fanta_uva.textContent = fanta_uva.quantidade;
    quant_pepsi.textContent = pepsi.quantidade;
    quant_combo_1.textContent = combo_1.quantidade;
    quant_combo_2.textContent = combo_2.quantidade;
    quant_combo_3.textContent = combo_3.quantidade;
    quant_combo_4.textContent = combo_4.quantidade;
    quant_combo_5.textContent = combo_5.quantidade;
    quant_combo_6.textContent = combo_6.quantidade;
}

/// =========================
/// PREPARANDO O CARRINHO
/// =========================

const carrinho_btn = document.getElementById('carrinho-btn');
carrinho_btn.addEventListener('click', (evento) => {
    evento.preventDefault();
    const parametros = new URLSearchParams();

    /// Adicionando os produtos no carrinho
    for (const produto of produtos) {
        if (produto.quantidade > 0) {
            parametros.append('itens', JSON.stringify({
                quantidade: produto.quantidade,
                nome: produto.nome,
                preco: produto.preco,
                imagem: produto.imagem
            }));
        }
    }

    if (parametros.getAll('itens').length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }

    window.location.href = `carrinho.html?${parametros}`;
});
