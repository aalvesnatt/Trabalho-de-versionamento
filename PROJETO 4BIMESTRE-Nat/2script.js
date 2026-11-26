document.addEventListener("keydown", (e) => {

    if(e.key === "ArrowRight"){
        document.getElementById("proximo").click();
    }

    if(e.key === "ArrowLeft"){
        document.getElementById("anterior").click();
    }
});
const secoes = document.querySelectorAll(".secao");

let atual = 0;

function irParaSecao(indice){
    secoes[indice].scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

document.getElementById("proximo").addEventListener("click", () => {

    if(atual < secoes.length - 1){
        atual++;
        irParaSecao(atual);
    }
});

document.getElementById("anterior").addEventListener("click", () => {

    if(atual > 0){
        atual--;
        irParaSecao(atual);
    }
});

window.addEventListener("scroll", () => {

    secoes.forEach((secao, indice) => {

        const topo = secao.offsetTop - 150;
        const base = topo + secao.offsetHeight;

        if(window.scrollY >= topo && window.scrollY < base){
            atual = indice;
        }
    });
});