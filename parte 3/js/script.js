//elementos do html
const botao = document.getElementById("btn-acao");
const conteudo = document.getElementById("cont-dinamico");

//frases
const frases = [
    "Frase 01",
    "Frase 02",
    "Frase 03",
    "Frase 04",
    "Frase 05",
    "Frase 06",
    "Frase SLA"
];

//variavel da ultima frase
let lastFrase = "";

//funcao de aleatorizar frase sem repetir
function gerarFrase() {
    let newFrase;

    do {
        const indice = Math.floor(Math.random() * frases.length);
        newFrase = frases[indice];
    } while (newFrase === lastFrase);

    lastFrase = newFrase;
    return newFrase;
}

//evento de clicar
botao.addEventListener("click", () => {
    const frase = gerarFrase();
    conteudo.innerHTML = `<p>${frase}</p>`;
})
