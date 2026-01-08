const IMAGENS = ["Cerejeira\ 1.png", "Cerejeira\ 2.png", "Cerejeira\ 3.png", "Cerejeira\ 4.png"];
const INTERVALO_MS = 280;
const VIDA_MS_MIN = 9000;
const VIDA_MS_MAX = 13000;
const TAM_MIN = 18;
const TAM_MAX = 36;
const DUR_MIN = 7;
const DUR_MAX = 12;

const canvas = document.getElementById("canvas");

function rand(min, max){
 return Math.random() * (max - min) + min;
}

function criarPetala(){
    const p = document.createElement("div");
    p.className = "petala";


    const img = IMAGENS[Math.floor(Math.random() * IMAGENS.length)];
    p.style.backgroundImage = `url('${img}')`;

    p.style.left = `${Math.random() * window.innerWidth}px`;
    p.style.top = `-${rand(5, 20)}vh`;

    const tam = rand(TAM_MIN, TAM_MAX);
    p.style.width = `${tam}px`;
    p.style.height = `${tam}px`;

    const direcao = Math.random() < 0.5 ? "vento-direita" : "vento-esquerda";
    const duracao = rand(DUR_MIN, DUR_MAX);
    const atraso = rand(0, 2); 
    
    p.style.animationName = `${direcao}, flutuar`;
    p.style.animationDuration = `${duracao}s, ${rand(2.5, 4)}s`;
    p.style.animationDelay = `${atraso}s, 0s`;

    canvas.appendChild(p);

    const vida = rand(VIDA_MS_MIN, VIDA_MS_MAX);
    setTimeout(() => p.remove(), vida);
}


const loop = setInterval(criarPetala, INTERVALO_MS);

window.addEventListener("resize", () => {

});
