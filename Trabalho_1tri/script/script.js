let tamanhoBase = 16; 

function alterarFonte(valor) {
    tamanhoBase = tamanhoBase + valor;
    if (tamanhoBase < 12) tamanhoBase = 12;
    if (tamanhoBase > 28) tamanhoBase = 28;
    document.body.style.fontSize = tamanhoBase + "px";

    const tituloBanner = document.querySelector("#fundo h1");
    if (tituloBanner) {
       
        tituloBanner.style.fontSize = (tamanhoBase * 3) + "px";
    }
}

function trocarTema() {
    document.body.classList.toggle("tema-escuro");
}

let fotos = ["img/carrosel_1.jpg", "img/carrosel_2.jpg", "img/carrosel_3.webp", "img/carrosel_4.webp", "img/carrosel_5.webp"];
let posicao = 0;

function atualizarCarrossel() {
    document.getElementById("foto-carrossel").src = fotos[posicao];
    const barras = document.querySelectorAll('.barrinha');
    barras.forEach((b, i) => {
        if (i === posicao) {
            b.classList.add('ativa');
        } else {
            b.classList.remove('ativa');
        }
    });
}

function proximo() {
    posicao = (posicao + 1) % fotos.length;
    atualizarCarrossel();
}

function anterior() {
    posicao = (posicao - 1 + fotos.length) % fotos.length;
    atualizarCarrossel();
}