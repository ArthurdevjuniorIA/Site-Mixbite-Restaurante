const imagens = [
    'assets/imgs/home/Foto1-loop.png',
    'assets/imgs/home/Foto2-loop.png',
    'assets/imgs/home/Foto3-loop.png'
];

const imagemBanner = document.querySelector('.imagem-loop');
const botoes = document.querySelectorAll('.indicadores-loop .button');

if (!imagemBanner || botoes.length === 0) {
    // A página não tem carrossel; o restante do script não deve rodar.
} else {

let indiceAtual = 0;

// Pré-carrega as imagens para a troca ser instantânea
imagens.forEach((caminho) => {
    const img = new Image();
    img.src = caminho;
});

function mostrarSlide(indice) {
    if (indice === indiceAtual) return;

    indiceAtual = indice;

    // Atualiza o botão amarelo
    botoes.forEach(botao => botao.removeAttribute('id'));
    botoes[indiceAtual].id = 'ativo';

    // Suaviza levemente sem apagar a imagem (vai só até 0.65)
    imagemBanner.style.opacity = '0.65';

    // Troca a imagem rapidamente (180ms) e retorna ao brilho normal
    setTimeout(() => {
        imagemBanner.src = imagens[indiceAtual];
        imagemBanner.style.opacity = '1';
    }, 180);
}

function proximoSlide() {
    const proximoIndice = (indiceAtual + 1) % imagens.length;
    mostrarSlide(proximoIndice);
}

let intervalo = setInterval(proximoSlide, 7000);

botoes.forEach((botao, index) => {
    botao.addEventListener('click', () => {
        mostrarSlide(index);

        clearInterval(intervalo);
        intervalo = setInterval(proximoSlide, 7000);
    });
});

}
// ATUALIZAÇÃO DINÂMICA DO TEMPO DAS AVALIAÇÕES
function formatarTempoDecorrido(totalMinutos) {
    if (totalMinutos < 1) {
        return "Agora mesmo";
    }
    if (totalMinutos === 1) {
        return "Há 1 minuto";
    }
    if (totalMinutos < 60) {
        return `Há ${totalMinutos} minutos`;
    }

    const horas = Math.floor(totalMinutos / 60);
    if (horas === 1) {
        return "Há 1 hora";
    }
    if (horas < 24) {
        return `Há ${horas} horas`;
    }

    const dias = Math.floor(horas / 24);
    return dias === 1 ? "Há 1 dia" : `Há ${dias} dias`;
}

function iniciarContadorAvaliacoes() {
    const elementosTempo = document.querySelectorAll('.tempo-avaliacao');
    if (elementosTempo.length === 0) return;

    // Salva o momento em que o usuário entrou no site pela primeira vez (para continuar contando ao recarregar)
    let inicioVisita = localStorage.getItem('mixbite_inicio_visita');
    if (!inicioVisita) {
        inicioVisita = Date.now();
        localStorage.setItem('mixbite_inicio_visita', inicioVisita);
    }

    function atualizarTempos() {
        const minutosPassadosNaSessao = Math.floor((Date.now() - Number(inicioVisita)) / 60000);

        elementosTempo.forEach((elemento) => {
            const minutosIniciais = Number(elemento.getAttribute('data-minutos')) || 0;
            const tempoAtual = minutosIniciais + minutosPassadosNaSessao;
            elemento.textContent = formatarTempoDecorrido(tempoAtual);
        });
    }

    // Atualiza imediatamente ao abrir a página e depois a cada 1 minuto (60.000 ms)
    atualizarTempos();
    setInterval(atualizarTempos, 60000);
}

iniciarContadorAvaliacoes();