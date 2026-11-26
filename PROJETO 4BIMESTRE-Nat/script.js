
let indiceAtual = 0;

const fotos = document.querySelectorAll(".foto");
const pontos = document.querySelectorAll(".ponto");

// MOSTRAR FOTO SELECIONADA

function mostrarFoto(indice) {

    // Esconde todas as fotos
    fotos.forEach(foto => {
        foto.classList.remove("ativa");
    });

    // Desativa todos os indicadores
    pontos.forEach(ponto => {
        ponto.classList.remove("ativo");
    });

    // Atualiza o índice
    indiceAtual = indice;

    // Exibe a foto e o indicador selecionados
    fotos[indiceAtual].classList.add("ativa");
    pontos[indiceAtual].classList.add("ativo");
}

// AVANÇAR FOTO

function avancarFoto() {

    indiceAtual++;

    if (indiceAtual >= fotos.length) {
        indiceAtual = 0;
    }

    mostrarFoto(indiceAtual);
}

// VOLTAR FOTO

function voltarFoto() {

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = fotos.length - 1;
    }

    mostrarFoto(indiceAtual);
}
