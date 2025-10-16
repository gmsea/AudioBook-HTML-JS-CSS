// CamelCase
const botaoCapituloAnterior = document.getElementById("anterior");
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const audio = document.getElementById("audio-capitulo");
const textoCapitulo = document.getElementById("capitulo");
const qtdCapitulos = 10;

let taTocando = false;
let capituloAtual = 1;

// console.log(audio);

// audio.play();


function tocarFaixa() {
    console.log("clicou!");
    audio.play();
    taTocando = true;
    console.log("Deu play");
    botaoPlayPause.classList.add("tocando")
}

function pausarFaixa() {
    console.log("clicou!");
    audio.pause();
    taTocando = false;
    console.log("Deu pause");
    botaoPlayPause.classList.remove("tocando")

}

function tocarOuPausar() {
    if (taTocando === true) {
        pausarFaixa();
    } else {
        tocarFaixa();
    }

}

function proximoCapitulo() {
    if (capituloAtual < qtdCapitulos) {
        capituloAtual = capituloAtual + 1;
    } else {
        capituloAtual = 1
    }
    textoCapitulo.innerText = "Capítulo " + capituloAtual
    audio.src = "./audio/" + capituloAtual + ".mp3";
    tocarFaixa()

}


function capituloAnterior() {
    if (capituloAtual === 1) {
        capituloAtual = qtdCapitulos
    } else {
        capituloAtual = capituloAtual - 1;
    }
    textoCapitulo.innerText = "Capítulo " + capituloAtual
    audio.src = "./audio/" + capituloAtual + ".mp3";
    tocarFaixa()


}


botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);