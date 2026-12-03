let usuarioLogado = localStorage.getItem("usuarioLogado");
if (!usuarioLogado) {
  window.location.href = "index.html";
}

let NIVEIS = {
  facil:   { pares: 6,  colunas: 4, tempo: 90 },
  medio:   { pares: 8,  colunas: 4, tempo: 100 },
  dificil: { pares: 12, colunas: 6, tempo: 120 },
};

let VERSO_CARTA = "carta-verso.jpg";

let CARTAS_MISTICAS = [
  { id: "lua",       arquivo: "lua.jpg",       rotulo: "LUA",     simboloFallback: "☽" },
  { id: "sol",       arquivo: "sol.jpg",       rotulo: "SOL",     simboloFallback: "☀" },
  { id: "estrela",   arquivo: "estrela.jpg",   rotulo: "ESTRELA", simboloFallback: "✦" },
  { id: "crescente", arquivo: "crescente.jpg", rotulo: "CRES.",   simboloFallback: "☾" },
  { id: "infinito",  arquivo: "infinito.jpg",  rotulo: "INFIN.",  simboloFallback: "∞" },
  { id: "fogo",      arquivo: "fogo.jpg",      rotulo: "FOGO",    simboloFallback: "△" },
  { id: "agua",      arquivo: "agua.jpg",      rotulo: "ÁGUA",    simboloFallback: "▽" },
  { id: "oraculo",   arquivo: "oraculo.jpg",   rotulo: "ORÁCULO", simboloFallback: "⚹" },
  { id: "eter",      arquivo: "eter.jpg",      rotulo: "ÉTER",    simboloFallback: "✧" },
  { id: "arcano",    arquivo: "arcano.jpg",    rotulo: "ARCANO",  simboloFallback: "⚜" },
  { id: "talisma",   arquivo: "talisma.jpg",   rotulo: "TALISMÃ", simboloFallback: "❖" },
  { id: "astro",     arquivo: "astro.jpg",     rotulo: "ASTRO",   simboloFallback: "✶" },
];

let elNomeJogador = document.getElementById("nomeJogador");
let elNivel = document.getElementById("nivel");
let elTempo = document.getElementById("tempo");
let elJogadas = document.getElementById("jogadas");
let elPares = document.getElementById("pares");
let elTabuleiro = document.getElementById("tabuleiro");
let elMensagem = document.getElementById("mensagemTabuleiro");
let btnPlay = document.getElementById("btnPlay");
let btnPause = document.getElementById("btnPause");
let btnStop = document.getElementById("btnStop");
let btnSair = document.getElementById("btnSair");

let estado = "parado";
let tempoRestante = 0;
let intervaloTimer = null;
let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;
let jogadas = 0;
let paresEncontrados = 0;

elNomeJogador.textContent = usuarioLogado;

function formatarTempo(segundos) {
  let min = String(Math.floor(segundos / 60)).padStart(2, "0");
  let seg = String(segundos % 60).padStart(2, "0");
  return min + ":" + seg;
}

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function atualizarPainel() {
  let config = NIVEIS[elNivel.value];
  elTempo.textContent = formatarTempo(tempoRestante);
  elJogadas.textContent = jogadas;
  elPares.textContent = paresEncontrados + "/" + config.pares;

  elTempo.classList.toggle("alerta-tempo", estado === "jogando" && tempoRestante <= 10);
}

function atualizarBotoes() {
  btnPlay.disabled = estado === "jogando";
  btnPause.disabled = estado !== "jogando";
  btnStop.disabled = estado === "parado";
  elNivel.disabled = estado !== "parado";
}

function mostrarMensagem(texto) {
  if (texto) {
    elMensagem.textContent = texto;
    elMensagem.classList.remove("escondida");
  } else {
    elMensagem.classList.add("escondida");
  }
}

function montarTabuleiro() {
  let config = NIVEIS[elNivel.value];

  let escolhidas = CARTAS_MISTICAS.slice(0, config.pares);
  let baralho = embaralhar([...escolhidas, ...escolhidas]);

  elTabuleiro.innerHTML = "";
  elTabuleiro.style.setProperty("--colunas", config.colunas);

  baralho.forEach((cartaInfo) => {
    let carta = document.createElement("button");
    carta.className = "carta";
    carta.dataset.figura = cartaInfo.id;

    carta.innerHTML =
      '<div class="carta-interior">' +
        '<div class="carta-frente">' +
          '<img src="img/' + VERSO_CARTA + '" alt="Verso da carta" class="carta-imagem-verso" ' +
            'onerror="this.style.display=\'none\'">' +
        "</div>" +
        '<div class="carta-verso carta-mistica">' +
          '<span class="carta-topo">' + cartaInfo.rotulo + "</span>" +
          '<img src="img/' + cartaInfo.arquivo + '" alt="' + cartaInfo.rotulo + '" class="carta-imagem" ' +
            'onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'block\';">' +
          '<span class="carta-simbolo" style="display:none;">' + cartaInfo.simboloFallback + "</span>" +
        "</div>" +
      "</div>";

    carta.addEventListener("click", () => clicarCarta(carta));
    elTabuleiro.appendChild(carta);
  });
}

function clicarCarta(carta) {
  if (estado !== "jogando" || bloqueado) return;
  if (carta.classList.contains("virada") || carta.classList.contains("encontrada")) return;

  carta.classList.add("virada");
  if (primeiraCarta === null) {
    primeiraCarta = carta;
    return;
  }

  segundaCarta = carta;
  jogadas++;
  verificarPar();
  atualizarPainel();
}

function verificarPar() {
  let acertou = primeiraCarta.dataset.figura === segundaCarta.dataset.figura;

  if (acertou) {
    primeiraCarta.classList.add("encontrada");
    segundaCarta.classList.add("encontrada");
    paresEncontrados++;
    limparJogada();

    if (paresEncontrados === NIVEIS[elNivel.value].pares) {
      vencer();
    }
  } else {
    bloqueado = true;
    setTimeout(() => {
      primeiraCarta.classList.remove("virada");
      segundaCarta.classList.remove("virada");
      limparJogada();
      bloqueado = false;
    }, 800);
  }
}

function limparJogada() {
  primeiraCarta = null;
  segundaCarta = null;
}

function iniciarTimer() {
  pararTimer();
  intervaloTimer = setInterval(() => {
    tempoRestante--;
    atualizarPainel();

    if (tempoRestante <= 0) {
      perder();
    }
  }, 1000);
}

function pararTimer() {
  clearInterval(intervaloTimer);
  intervaloTimer = null;
}

function jogar() {
  if (estado === "parado") {
    jogadas = 0;
    paresEncontrados = 0;
    bloqueado = false;
    limparJogada();
    tempoRestante = NIVEIS[elNivel.value].tempo;
    montarTabuleiro();
  }

  estado = "jogando";
  mostrarMensagem("");
  iniciarTimer();
  atualizarBotoes();
  atualizarPainel();
}

function pausar() {
  if (estado !== "jogando") return;
  estado = "pausado";
  pararTimer();
  mostrarMensagem("Jogo pausado. Clique em Play para continuar");
  atualizarBotoes();
  atualizarPainel();
}

function parar() {
  pararTimer();
  estado = "parado";
  bloqueado = false;
  limparJogada();
  jogadas = 0;
  paresEncontrados = 0;
  tempoRestante = NIVEIS[elNivel.value].tempo;
  montarTabuleiro();
  mostrarMensagem("Escolha o nível e clique em Play");
  atualizarBotoes();
  atualizarPainel();
}

function sair() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "index.html";
}

function vencer() {
  pararTimer();
  estado = "parado";
  let gasto = NIVEIS[elNivel.value].tempo - tempoRestante;
  atualizarBotoes();
  atualizarPainel();
  mostrarAlerta(
    "Parabéns, " + usuarioLogado + "! Você venceu em " +
    formatarTempo(gasto) + " com " + jogadas + " jogadas.",
    "sucesso",
    parar
  );
}

function perder() {
  pararTimer();
  estado = "parado";
  tempoRestante = 0;
  atualizarBotoes();
  atualizarPainel();
  mostrarAlerta("O tempo acabou! Tente de novo.", "erro", parar);
}

btnPlay.addEventListener("click", jogar);
btnPause.addEventListener("click", pausar);
btnStop.addEventListener("click", parar);
btnSair.addEventListener("click", sair);

elNivel.addEventListener("change", parar);

parar();