<div align="center">

# 🍔🍕 MixBite

### Uma mistura de sabores, do clique à mesa.

**Hambúrgueres · Pizzas · Pastéis · Milk-shakes**

Site institucional e cardápio digital do **MixBite**, restaurante fictício da Zona Norte de Natal/RN. Projeto **por enquanto exclusivamente front-end**, feito com HTML, CSS e JavaScript puros, sem frameworks. O back-end está entre as [próximas evoluções](#-roadmap).

## [🚀 Acesse o site publicado no GitHub Pages](https://arthurdevjunioria.github.io/Site-Mixbite-Restaurante/)

<img src="docs/screenshots/site_home.png" alt="Página inicial do MixBite" width="90%">

[![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-F2B705?style=for-the-badge)](#-roadmap)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-063C18?style=for-the-badge&logo=github&logoColor=white)](https://arthurdevjunioria.github.io/Site-Mixbite-Restaurante/)
[![Licença](https://img.shields.io/badge/Licen%C3%A7a-GPLv3-063C18?style=for-the-badge)](./LICENSE)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem frameworks](https://img.shields.io/badge/Zero-Frameworks-063C18?style=flat-square)

[**🌐 Ver o site ao vivo**](https://arthurdevjunioria.github.io/Site-Mixbite-Restaurante/) · [**🚀 Rodar localmente**](#-como-executar-localmente) · [**🛒 Como o carrinho funciona**](#-como-o-carrinho-funciona) · [**🗺️ Roadmap**](#-roadmap) · [**🤝 Contribuir**](#-como-contribuir)

</div>

---

## 👔 Para recrutadores

| O que avaliar | Onde ver no projeto |
| :--- | :--- |
| **Lógica em JavaScript** | Carrinho com 42 produtos, quantidades, total e restauração do pedido: [`menu.js`](src/js/menu.js) e [`carrinho.js`](src/js/carrinho.js) |
| **Manipulação do DOM e assincronismo** | Rodapé carregado com `fetch`: [`global.js`](src/js/global.js) |
| **Interatividade** | Carrossel e tempo das avaliações: [`home.js`](src/js/home.js) |
| **Layout responsivo** | Estilos para celular, tablet e desktop: [`src/css/`](src/css/) |
| **Trabalho em equipe** | Três desenvolvedores, com histórico de commits, branches e Pull Requests |
| **Visão crítica** | [Limitações conhecidas](#-limitações-conhecidas) e [roadmap](#-roadmap) documentados |

### ⏱️ Teste em 1 minuto

1. Abra o [site](https://arthurdevjunioria.github.io/Site-Mixbite-Restaurante/) e clique nos indicadores do carrossel.
2. Entre no cardápio pelo ícone de pedido, no cabeçalho.
3. Adicione dois ou três itens e clique no ícone do carrinho.
4. Confira o total, volte ao cardápio e veja que as quantidades continuam lá.

---

## 📸 O site em funcionamento

<div align="center">

**Cardápio interativo**

<img src="docs/screenshots/site_menu.png" alt="Cardápio com categorias e botões de adicionar ao carrinho" width="90%">

**Carrinho com total calculado**

<img src="docs/screenshots/site_carrinho.png" alt="Carrinho com itens e valor total" width="90%">

**Versão para celular**

<img src="docs/screenshots/site_mobile.png" alt="Página inicial no celular" width="30%">

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Layouts](#-layouts)
- [Páginas e funcionalidades](#-páginas-e-funcionalidades)
- [Como o carrinho funciona](#-como-o-carrinho-funciona)
- [Limitações conhecidas](#-limitações-conhecidas)
- [Decisões técnicas](#-decisões-técnicas)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Tecnologias utilizadas](#-tecnologias-utilizadas)
- [Como executar localmente](#-como-executar-localmente)
- [Solução de problemas](#-solução-de-problemas)
- [Roadmap](#-roadmap)
- [Como contribuir](#-como-contribuir)
- [Desenvolvedores](#-desenvolvedores)
- [Documentação do projeto](https://docs.google.com/document/d/1JiE7EdJ3MjvT-Zh_kMcH2rIidLVecpBJtrpUk8z2as8/edit?usp=sharing)
- [Licença](#-licença)

---

## 🎯 Sobre o projeto

O **MixBite** é um projeto de portfólio que simula a presença digital de um restaurante: página institucional, cardápio com 42 itens e uma página de carrinho. A marca reúne hambúrgueres, pizzas, pastéis e milk-shakes, além de bebidas e combos.

O foco técnico é **construir um site multipágina sem depender de frameworks**, exercitando os fundamentos da web:

| Princípio | Como aparece no projeto |
| :--- | :--- |
| 🧱 **Componente reutilizável** | O rodapé é escrito uma única vez (`footer.html`) e injetado nas páginas via `fetch` |
| 🗂️ **Organização por página** | Cada página tem o seu próprio HTML, CSS e JS, mais os arquivos `global.*` compartilhados |
| 🎨 **Identidade consistente** | Variáveis CSS (`:root`), fonte Montserrat local e paleta verde, amarelo e vermelho |
| 📱 **Layout responsivo** | Estilos pensados para celular, com ajustes em `min-width: 768px` e `1024px` |
| 🔗 **Estado via URL** | O carrinho viaja entre as páginas pela *query string*, sem banco de dados |

> ℹ️ **Escopo:** não há backend, banco de dados nem integração real de pagamento. O botão "Pagar" é uma simulação (veja [Como o carrinho funciona](#-como-o-carrinho-funciona)).

---

## 🖼️ Layouts

Protótipos de layout (mobile, tablet e desktop) usados como referência de design. Ficam em [`docs/screenshots/`](./docs/screenshots/).

<div align="center">
  <img src="docs/screenshots/layout_home.png" alt="Layout da página inicial do MixBite em mobile, tablet e desktop" width="80%">
  <br><br>
  <img src="docs/screenshots/layout_menu.png" alt="Layout da página de cardápio do MixBite" width="49%">
  <img src="docs/screenshots/layout_car.png" alt="Layout da página de carrinho do MixBite" width="49%">
</div>

> São imagens de design, não capturas do site rodando. Para ver o resultado final, acesse o [site ao vivo](https://arthurdevjunioria.github.io/Site-Mixbite-Restaurante/).

---

## ✨ Páginas e funcionalidades

### 🏠 Página inicial (`index.html`)

- **Apresentação da marca** com logo e texto de boas-vindas.
- **Carrossel promocional** com 3 banners:
  - troca automática a cada **7 segundos**;
  - indicadores clicáveis para navegação manual (o temporizador reinicia ao clicar);
  - imagens **pré-carregadas** com `new Image()` e transição de opacidade.
- **Localização:** imagem de mapa com link para o Google Maps, endereço e ponto de referência.
- **Avaliações:** 6 avaliações de exemplo, escritas direto no HTML. O texto "Há X minutos" é recalculado a cada minuto (veja [Decisões técnicas](#-decisões-técnicas)).
- **Contato:** telefone e botão de e-mail que abre o Gmail com o destinatário preenchido.
- **Navegação por âncoras** no cabeçalho fixo, com rolagem suave.

### 📖 Cardápio (`src/pages/menu.html`)

Seis categorias, com menu de navegação fixo (*sticky*) que leva a cada seção:

| Categoria | Itens | Faixa de preço |
| :--- | :---: | :--- |
| 🍕 Pizzas (6 salgadas + 6 doces) | 12 | R$ 25,00 a R$ 45,00 |
| 🍔 Hambúrgueres | 6 | R$ 24,00 a R$ 32,00 |
| 🥟 Pastéis | 6 | R$ 9,00 a R$ 12,00 |
| 🥤 Milk-shakes | 6 | R$ 18,00 a R$ 22,00 |
| 🧃 Bebidas diversas | 6 | R$ 3,50 a R$ 6,00 |
| 🎁 Combos MixBite | 6 | R$ 19,90 a R$ 49,90 |

Cada item tem botões de **adicionar** e **remover** e um contador de quantidade.

Ao abrir o cardápio, uma janela avisa que voltar à página inicial reinicia o pedido.

### 🛒 Carrinho (`src/pages/carrinho.html`)

Lista os itens escolhidos (quantidade, produto e valor), mostra o **total do pedido** e oferece as ações **Reiniciar pedido** e **Pagar**.

---

## 🛒 Como o carrinho funciona

Não há `localStorage`, cookies nem servidor no fluxo do carrinho. **Os dados do pedido viajam na URL.**

```mermaid
flowchart LR
    A[Cardápio<br/>quantidades em JavaScript] -->|ícone do carrinho| B[URL<br/>itens e total]
    B --> C[Carrinho<br/>lista e total na tela]
    C -->|voltar ao cardápio| A
    C -->|reiniciar ou pagar| D[Cardápio zerado]
```

### 1. O cardápio guarda cada produto como um objeto

Em `src/js/menu.js`, cada um dos 42 produtos é um objeto com quantidade, nome e preço:

```js
let pizza_calabresa = {
    quantidade: 0,
    nome: 'Calabresa',
    preco: 45.00
};
```

- A quantidade de cada item vai de **0 a 9**. Ao chegar em 9, o botão de adicionar fica cinza.
- Todos os objetos são reunidos em um array `produtos`, percorrido na hora de montar o pedido.

### 2. Ao clicar no ícone do carrinho, o pedido vira URL

```js
if (produto.quantidade > 0) {
    produtos_carrinho += `itens=${produto.quantidade},${produto.nome},${produto.preco}&`;
    total += produto.quantidade * produto.preco;
}

window.location.href = `carrinho.html?${produtos_carrinho}total=${total.toFixed(2)}`;
```

Exemplo de URL gerada para 2 pizzas Calabresa e 1 Pepsi:

```text
carrinho.html?itens=2,Calabresa,45&itens=1,Pepsi,5.5&total=95.50
```

Se nenhum item foi selecionado, o site mostra um `alert('Seu carrinho está vazio.')` e não navega.

### 3. O carrinho lê a URL e exibe o pedido

`src/js/carrinho.js` usa `URLSearchParams`, pega todos os parâmetros `itens` (cada um no formato `quantidade,nome,preco`) e o `total`, e monta as linhas da tabela.

### 4. Ações da página do carrinho

| Ação | O que acontece |
| :--- | :--- |
| **Ícone de pedido** (cabeçalho) | Volta ao `menu.html` **levando os mesmos parâmetros**, e o cardápio restaura as quantidades (a correspondência é feita por **nome + preço**) |
| **Reiniciar Pedido** | Vai para `menu.html` **sem parâmetros**, com o cardápio zerado |
| **Pagar** | Abre um `confirm()`; se confirmado, redireciona para `menu.html` sem parâmetros. **Nenhum pagamento é processado** |

---

## ⚠️ Limitações conhecidas

Por ser um projeto estático e didático, existem limitações assumidas:

- **Sem persistência:** o pedido existe apenas na URL. Fechar a aba ou abrir o cardápio sem parâmetros zera tudo.
- **Sem validação:** preços e total são lidos da URL como vieram, e quem edita o endereço consegue alterar os valores. Isso é aceitável numa simulação, mas inviável num sistema real (seria necessário um backend).
- **Montagem de HTML a partir da URL:** `carrinho.js` insere os valores recebidos com `innerHTML`, sem tratamento. É um ponto a corrigir antes de qualquer uso além do didático (veja o [Roadmap](#-roadmap)).
- **Preço unitário no carrinho:** cada linha mostra o valor de uma unidade, enquanto o total considera as quantidades.
- **Pagamento simulado:** o botão "Pagar" apenas confirma e redireciona.
- **Cabeçalho repetido:** o rodapé é um componente compartilhado, mas o cabeçalho ainda está copiado em cada página.
- **Peso das imagens:** a pasta `assets/` soma cerca de 25 MB e os banners do carrossel têm cerca de 2,3 MB cada.

---

## 🧠 Decisões técnicas

<details>
<summary><b>Por que sem frameworks?</b></summary>

<br>

O objetivo é dominar os fundamentos: DOM, eventos, assincronicidade, CSS moderno e organização de arquivos. Frameworks resolvem problemas que só fazem sentido depois de entendermos o problema original.

</details>

<details>
<summary><b>Como funciona a injeção do rodapé?</b></summary>

<br>

O arquivo `src/js/global.js` detecta se a página está em uma subpasta (`window.location.pathname.includes('/pages/')`), busca `src/components/footer.html` com a **Fetch API** e insere o HTML na `div#footer-placeholder`. Em seguida, **reescreve os caminhos** de `src` das imagens e `href` dos links do componente, para que o mesmo arquivo funcione na raiz e em `src/pages/`.

```text
index.html            →  ./src/components/footer.html        (base ./)
src/pages/menu.html   →  ../../src/components/footer.html    (base ../../)
```

Links externos (`https:`) e âncoras (`#`) não são alterados.

**Vantagem:** uma mudança no rodapé (créditos, links) é feita em um único arquivo.

</details>

<details>
<summary><b>Como o carrossel evita "piscadas" entre os slides?</b></summary>

<br>

As três imagens são carregadas antecipadamente com `new Image()`, então já estão em cache quando a troca acontece. Ao mudar de slide, a opacidade vai a 0.65 e volta a 1 após 180 ms, com `transition: opacity 0.25s` no CSS. O script também verifica se o carrossel existe na página antes de rodar.

</details>

<details>
<summary><b>Como o "Há X minutos" das avaliações é atualizado?</b></summary>

<br>

Cada avaliação traz o tempo inicial em `data-minutos`. Na primeira visita, o `home.js` grava o horário em `localStorage` (chave `mixbite_inicio_visita`) e, a cada 60 segundos, soma os minutos decorridos ao valor inicial, formatando o texto ("Há 2 horas", "Há 1 dia" etc.). Assim o contador continua de onde parou ao recarregar a página. É o único uso de `localStorage` no projeto.

</details>

<details>
<summary><b>Por que a fonte é local?</b></summary>

<br>

A **Montserrat Variable** (`.woff2`) fica em `assets/fonts/` e é carregada via `@font-face` em `global.css`, com pesos de 100 a 900 em um único arquivo. Isso elimina a dependência de CDNs externos.

</details>

---

## 📂 Estrutura de pastas

```text
Site-Mixbite-Restaurante/
├── index.html                  # Página inicial
├── LICENSE                     # GNU GPL v3
├── README.md
├── docs/
│   └── screenshots/            # Layouts de design (home, cardápio, carrinho)
├── assets/
│   ├── fonts/                  # Montserrat Variable (.woff2)
│   └── imgs/
│       ├── brand/              # Logo e favicon
│       ├── home/               # Banners do carrossel, mapa e avatares das avaliações
│       ├── icons/              # Ícones SVG da interface e redes sociais
│       └── menu/               # Fotos dos produtos do cardápio
└── src/
    ├── components/
    │   └── footer.html         # Rodapé reutilizável (injetado via fetch)
    ├── css/
    │   ├── global.css          # Fonte, variáveis, reset, cabeçalho e rodapé
    │   ├── home.css            # Página inicial
    │   ├── menu.css            # Cardápio
    │   └── carrinho.css        # Carrinho
    ├── js/
    │   ├── global.js           # Injeção do rodapé e ajuste de caminhos
    │   ├── home.js             # Carrossel e contador das avaliações
    │   ├── menu.js             # Produtos, quantidades e envio ao carrinho
    │   └── carrinho.js         # Leitura da URL e exibição do pedido
    └── pages/
        ├── menu.html           # Cardápio
        └── carrinho.html       # Carrinho
```

### Convenção de arquivos

| Camada | Compartilhado | Específico da página |
| :--- | :--- | :--- |
| 🎨 CSS | `global.css` | `home.css` · `menu.css` · `carrinho.css` |
| ⚙️ JS | `global.js` | `home.js` · `menu.js` · `carrinho.js` |
| 🧩 HTML | `footer.html` | `index.html` · `menu.html` · `carrinho.html` |

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso no projeto |
| :--- | :--- |
| **HTML5** | Estrutura das páginas e navegação por âncoras |
| **CSS3** | Variáveis (`:root`), Flexbox, Grid, `position: sticky`/`fixed`, transições, *media queries* e `@font-face` com fonte variável |
| **JavaScript (ES6+)** | Manipulação do DOM, `fetch`, `URLSearchParams`, temporizadores e `localStorage` |
| **GitHub Pages** | Hospedagem estática gratuita |

Não há *build*, gerenciador de pacotes nem dependências para instalar.

---

## 🚀 Como executar localmente

> ⚠️ O rodapé é carregado com **Fetch API**. Abrir `index.html` direto pelo navegador (`file://`) é bloqueado por política **CORS**, e o rodapé não aparece. Use sempre um servidor local.

### Pré-requisitos

- Um navegador moderno (Chrome, Edge, Firefox ou Safari)
- [Git](https://git-scm.com/)
- Um servidor local, com uma das opções abaixo

### 1. Clone o repositório

```bash
git clone https://github.com/ArthurdevjuniorIA/Site-Mixbite-Restaurante.git
cd Site-Mixbite-Restaurante
```

### 2. Inicie um servidor local (escolha uma opção)

**Opção A: VS Code + Live Server (recomendado)**

1. Abra a pasta no **Visual Studio Code**.
2. Instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` → **Open with Live Server** (ou em **Go Live**, no canto inferior direito).

**Opção B: Python**

```bash
python -m http.server 5500
```

Acesse `http://localhost:5500`.

**Opção C: Node.js**

```bash
npx serve .
```

---

## 🩺 Solução de problemas

| Sintoma | Causa provável | Como resolver |
| :--- | :--- | :--- |
| Rodapé não aparece | Página aberta via `file://` | Rode por um servidor local (veja acima) |
| Erro de CORS no console | Mesmo motivo | Idem |
| Imagens do rodapé quebradas em subpáginas | Ajuste de caminhos não executado | Confira o console e o `global.js` |
| Carrinho aparece vazio | Página aberta sem parâmetros na URL | Monte o pedido no cardápio e use o ícone do carrinho |
| Aviso "Seu carrinho está vazio" | Nenhum item com quantidade maior que 0 | Adicione ao menos um item antes de abrir o carrinho |

---

## 🗺️ Roadmap

**Concluído**

- [x] Página inicial com apresentação, localização, avaliações e contato
- [x] Carrossel promocional com troca automática e manual
- [x] Rodapé componentizado via `fetch`
- [x] Cardápio com 6 categorias e 42 itens
- [x] Seleção de itens com contador (0 a 9 por produto)
- [x] Carrinho com lista de itens e total, via URL
- [x] Reiniciar pedido e voltar ao cardápio mantendo as quantidades

**Evolução planejada: de front-end para full stack**

| Etapa | Objetivo | Status |
| :--- | :--- | :---: |
| 1. Front-end | Site publicado com cardápio e carrinho interativos | ✅ Concluído |
| 2. API | Back-end que fornece os produtos e calcula o total no servidor | 🔜 Planejado |
| 3. Banco de dados | Persistência de produtos e pedidos | 🔜 Planejado |
| 4. Pedidos | Autenticação, histórico e painel do restaurante | 💭 Ideia |

**Melhorias no front-end**

- [ ] Tratar os dados lidos da URL em `carrinho.js` (evitar `innerHTML` com valores externos)
- [ ] Componentizar também o cabeçalho
- [ ] Persistir o carrinho com `localStorage`
- [ ] Permitir alterar quantidades na própria página do carrinho
- [ ] Mostrar o subtotal de cada item no carrinho
- [ ] Finalizar pedido de forma real (por exemplo, mensagem pronta para WhatsApp)
- [ ] Filtro e busca no cardápio
- [ ] Otimizar imagens (compressão e formatos modernos)
- [ ] Melhorias de acessibilidade (foco visível, `aria-*`, contraste)
- [ ] Auditoria de desempenho com Lighthouse

---

## 🤝 Como contribuir

Contribuições são bem-vindas!

1. Faça um **fork** do projeto.
2. Crie uma branch para sua alteração:
   ```bash
   git checkout -b feat/nome-da-feature
   ```
3. Faça commits claros, seguindo o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/):
   ```bash
   git commit -m "feat: adiciona alteração de quantidade no carrinho"
   ```
4. Envie para o seu fork:
   ```bash
   git push origin feat/nome-da-feature
   ```
5. Abra um **Pull Request** descrevendo o que mudou e por quê.

### Boas práticas do projeto

- Mantenha **um CSS e um JS por página** e coloque o que é comum em `global.*`.
- Use as **variáveis CSS** de `:root` em vez de valores soltos de cor.
- Ao alterar a navegação do cabeçalho, atualize `index.html`, `menu.html` e `carrinho.html`, pois ele ainda é repetido em cada página.
- Ao adicionar um produto, crie o card em `menu.html` **e** o objeto correspondente em `menu.js` (inclusive no array `produtos` e na restauração das quantidades).
- Não adicione bibliotecas ou frameworks. A proposta é código puro.
- Comprima as imagens antes de adicioná-las em `assets/imgs/`.

---

## 🙋 Minha participação (Arthur Kauã)

Pelo histórico de commits, atuei na página inicial, no cardápio, no carrinho, no rodapé e na documentação.

---

## 👨‍💻 Desenvolvedores

Projeto idealizado e desenvolvido em equipe por:

<div align="center">

| Desenvolvedor | GitHub |
| :---: | :---: |
| **Arthur Kauã** | [@ArthurdevjuniorIA](https://github.com/ArthurdevjuniorIA) |
| **Andrew Rafael** | [@andrewqdev](https://github.com/andrewqdev) |
| **Marcus Paulo** | [@marcuspdev](https://github.com/Marcuspdev) |

</div>

---

## 📄 Licença

Este projeto está sob a licença **GNU General Public License v3.0 (GPL-3.0)**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes sobre permissões de uso, modificação e distribuição.

---

<div align="center">

Feito com 🍔, 🍕 e muito ☕ em **Natal/RN**

⭐ Se o projeto te ajudou ou inspirou, deixe uma estrela no repositório!

</div>
