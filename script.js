/* ==================================================================
   DADOS
   Cada produto é um array com 5 posições:
   [0] marca | [1] descrição | [2] categoria | [3] preço | [4] caminho da imagem
   ================================================================== */
const produtos = [
    ['CAROLINA HERRERA', 'blush líquido carolina herrera good girl blusher', 'blush', 300.00, 'img/BlushCarolinaherrera.jpg'],
    ['RARE BEAUTY', 'blush líquido rare beauty soft pinch', 'blush', 150.00, 'img/BlushRareBeauty.jpg'],
    ['BRUNA TAVARES', 'blush contorno bruna tavares bt blush', 'blush', 66.00, 'img/BlushBruna.jpg'],
    ['BRUNA TAVARES', 'blush em stick bruna tavares coca-cola', 'blush', 90.00, 'img/Blushcoca.jpg'],
    ['FRAN BY FRANCINY EHLKE', 'gloss labial fran by franciny ehlke franboesa', 'Gloss', 70.00, 'img/GlossfranFramboesa.jpg'],
    ['BRUNA TAVARES', 'gloss labial bruna tavares ice', 'Gloss', 70.00, 'img/Glossiced.jpg'],
    ['BRUNA TAVARES', 'Gloss parceria brigerton', 'Gloss', 83.00, 'img/BTbrigerton.jpg'],
    ['MARI MARIA', 'gloss mari maria lip juice', 'Gloss', 56.00, 'img/lipjuice.jpg'],
    ['Too Faced', 'sombra em stick too faced quickie queen', 'Sombra', 150.00, 'img/sombratoofaced.jpg'],
    ['Guerlain', 'paleta de sombras guerlain ombres g', 'Sombra', 573.00, 'img/sombragurlain.jpg'],
    ['DIOR', 'blush dior backstage rosy glow', 'blush', 285.00, 'img/diorblush.jpg'],
    ['NARS', 'blush em pó nars orgasm', 'blush', 249.00, 'img/BlushNars.jpg'],
    ['BENEFIT', 'blush em pó benefit hoola', 'blush', 195.00, 'img/Benefit.jpg'],
    ['MARI MARIA', 'blush compacto mari maria beauty', 'blush', 49.90, 'img/BlushMari.jpg'],
    ['FENTY BEAUTY', 'gloss bomb fenty beauty universal lip luminizer', 'Gloss', 139.00, 'img/GlossFenty.jpg'],
    ['MAC', 'lipglass mac lip gloss', 'Gloss', 119.00, 'img/glossmac.jpg'],
    ['KIKO MILANO', '3d hydra lipgloss kiko milano', 'Gloss', 89.90, 'img/GlossKiko.jpg'],
    ['NATASHA DENONA', 'paleta de sombras natasha denona midi', 'Sombra', 420.00, 'img/sombranatasha.jpg'],
    ['HUDA BEAUTY', 'paleta de sombras huda beauty empower', 'Sombra', 399.00, 'img/hudasombra.jpg'],
    ['TOM FORD', 'quarteto de sombras tom ford eye color quad', 'Sombra', 590.00, 'img/tomsombra.jpg'],
    ['CHARLOTTE TILBURY', 'paleta de sombras charlotte tilbury luxury palette', 'Sombra', 380.00, 'img/sombracharlotye.jpg'],
    ['MARC JACOBS', 'sombra em gel marc jacobs o-mega', 'Sombra', 180.00, 'img/march.jpg'],
    ['MARC JACOBS', 'blush em pó marc jacobs air blush', 'blush', 210.00, 'img/marchblush.jpg']
];

/* ==================================================================
   REFERÊNCIAS AO HTML
   Guardamos os elementos em variáveis para não buscá-los toda hora.
   ================================================================== */
const divProdutos = document.getElementById("produtosContainer");  // onde os cards aparecem
const campoCategoria = document.getElementById("inputField");      // campo de texto do filtro
const formulario = document.getElementById("filtroForm");          // formulário de filtro
const botaoLimpar = document.getElementById("limparBtn");          // botão "Limpar"
const selectOrdenar = document.getElementById("ordenar");          // select de ordenação
const infoResultado = document.getElementById("resultadoInfo");    // texto "X produtos encontrados"
const pills = document.querySelectorAll("#pills .pill");           // botões Todos/Blush/Gloss/Sombra
const contador = document.getElementById("contadorCarrinho");      // número na sacola

// Quantidade de itens adicionados à sacola (começa em zero)
let itensCarrinho = 0;

/* ==================================================================
   FUNÇÃO: formatarPreco
   Converte um número para o formato de moeda brasileiro.
   Exemplo: 49.9 vira "R$ 49,90"
   ================================================================== */
function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/* ==================================================================
   FUNÇÃO: renderizarProdutos
   Recebe uma lista de produtos e desenha um card para cada um.
   ================================================================== */
function renderizarProdutos(listaProdutos) {
    // Limpa os cards anteriores antes de desenhar os novos
    divProdutos.innerHTML = "";
    // Atualiza o texto com a quantidade de resultados
    infoResultado.textContent = `${listaProdutos.length} produto(s) encontrado(s)`;

    // Se a lista estiver vazia, mostra um aviso e encerra a função
    if (listaProdutos.length === 0) {
        const aviso = document.createElement('div');
        aviso.className = 'col-12';
        aviso.innerHTML = '<div class="alert alert-warning mb-0">Nenhum produto encontrado. Tente buscar por "blush", "gloss" ou "sombra".</div>';
        divProdutos.appendChild(aviso);
        return;
    }

    // Para cada produto da lista, monta um card
    listaProdutos.forEach((produto) => {
        // Desestruturação: separa o array em variáveis com nome,
        // em vez de usar produto[0], produto[1], etc.
        const [marca, descricao, categoria, preco, imagem] = produto;

        // Coluna da grade: 2 por linha no celular, 3 no tablet, 4 no desktop
        const coluna = document.createElement('div');
        coluna.className = 'col-6 col-md-4 col-lg-3';

        // Card (h-100 faz todos terem a mesma altura)
        const card = document.createElement('article');   // <article> = conteúdo independente (semântica)
        card.className = 'card card-produto h-100';

        // Caixa cinza com a imagem do produto
        const wrap = document.createElement('div');
        wrap.className = 'img-wrap mb-2';
        const img = document.createElement('img');
        img.src = imagem;
        img.alt = descricao;   // texto alternativo (acessibilidade e imagem quebrada)
        wrap.appendChild(img);

        // Área de texto do card
        const corpo = document.createElement('div');
        corpo.className = 'd-flex flex-column flex-grow-1';

        const nome = document.createElement('h3');       // marca
        nome.className = 'marca mb-1';
        nome.textContent = marca;

        const desc = document.createElement('p');        // descrição
        desc.className = 'small text-capitalize flex-grow-1 mb-1';
        desc.textContent = descricao;

        const cat = document.createElement('span');      // etiqueta da categoria
        cat.className = 'badge text-bg-light border align-self-start mb-2 text-capitalize';
        cat.textContent = categoria;

        const precoEl = document.createElement('p');     // preço formatado
        precoEl.className = 'preco mb-2';
        precoEl.textContent = formatarPreco(preco);

        // Botão "Adicionar à sacola": soma 1 ao contador da navbar
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'btn btn-preto btn-sm';
        botao.textContent = 'Adicionar à sacola';
        botao.addEventListener('click', () => {
            itensCarrinho++;
            contador.textContent = itensCarrinho;
        });

        // Monta o card: junta as peças e coloca na página
        corpo.append(nome, cat, desc, precoEl, botao);
        card.append(wrap, corpo);
        coluna.appendChild(card);
        divProdutos.appendChild(coluna);
    });
}

/* ==================================================================
   FUNÇÃO: filtrarProdutos
   Lê o texto digitado, filtra a lista, ordena (se pedido) e redesenha.
   ================================================================== */
function filtrarProdutos() {
    // trim() tira espaços das pontas; toLowerCase() ignora maiúsculas/minúsculas
    const valorBusca = campoCategoria.value.trim().toLowerCase();

    // filter() mantém só os produtos que passam no teste.
    // Se a busca estiver vazia (!valorBusca), todos passam.
    // Caso contrário, o termo pode estar na categoria, na marca ou na descrição.
    let resultado = produtos.filter((produto) =>
        !valorBusca ||
        produto[2].toLowerCase().includes(valorBusca) ||
        produto[0].toLowerCase().includes(valorBusca) ||
        produto[1].toLowerCase().includes(valorBusca)
    );

    // Ordenação por preço. [...resultado] cria uma cópia do array,
    // porque sort() altera o array original e não queremos isso.
    // a[3] - b[3] ordena do menor para o maior; b[3] - a[3], do maior para o menor.
    if (selectOrdenar.value === 'menor') {
        resultado = [...resultado].sort((a, b) => a[3] - b[3]);
    } else if (selectOrdenar.value === 'maior') {
        resultado = [...resultado].sort((a, b) => b[3] - a[3]);
    }

    renderizarProdutos(resultado);
}

/* ==================================================================
   FUNÇÃO: aplicarFiltro
   Atalho usado por banners, categorias, botões e links do rodapé.
   Preenche o campo de busca, destaca o botão certo e filtra.
   ================================================================== */
function aplicarFiltro(valor) {
    campoCategoria.value = valor;
    // classList.toggle(classe, condição): adiciona "ativo" só no botão correspondente
    pills.forEach((p) => p.classList.toggle('ativo', p.dataset.filtro === valor.toLowerCase()));
    filtrarProdutos();
}

/* ==================================================================
   EVENTOS
   ================================================================== */

// Envio do formulário de filtro (clicar em "Filtrar" ou apertar Enter)
formulario.addEventListener('submit', function (event) {
    event.preventDefault();   // impede o navegador de recarregar a página
    pills.forEach((p) => p.classList.remove('ativo'));  // busca livre: nenhum botão fica marcado
    filtrarProdutos();
});

// Botão "Limpar": apaga o filtro e mostra todos os produtos
botaoLimpar.addEventListener('click', () => aplicarFiltro(''));

// Ao trocar a ordenação, refaz a lista
selectOrdenar.addEventListener('change', filtrarProdutos);

// Todo elemento com o atributo data-filtro (botões, banners, categorias, rodapé)
// aplica o filtro indicado nesse atributo ao ser clicado.
// O link também rola a página até #produtos por causa do href.
document.querySelectorAll('[data-filtro]').forEach((el) => {
    el.addEventListener('click', () => aplicarFiltro(el.dataset.filtro));
});

// Busca da navbar: filtra e rola suavemente até a seção de produtos
document.getElementById('buscaNav').addEventListener('submit', function (event) {
    event.preventDefault();
    aplicarFiltro(document.getElementById('buscaNavInput').value);
    document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
});

// Newsletter (só visual): mostra a mensagem de sucesso e limpa o campo
document.getElementById('newsletterForm').addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('newsMsg').classList.remove('d-none');  // revela a mensagem
    this.reset();                                                    // limpa o formulário
});

/* ==================================================================
   INICIALIZAÇÃO
   Ao abrir a página, mostra todos os produtos.
   ================================================================== */
renderizarProdutos(produtos);