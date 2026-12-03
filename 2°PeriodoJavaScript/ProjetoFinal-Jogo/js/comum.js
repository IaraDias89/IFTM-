function mostrarAlerta(mensagem, tipo = "info", aoFechar) {
  let alertaExistente = document.querySelector(".alerta-fundo");
  if (alertaExistente) {
    alertaExistente.remove();
  }

  let fundo = document.createElement("div");
  fundo.className = "alerta-fundo";

  let caixa = document.createElement("div");
  caixa.className = "alerta-caixa " + tipo;

  let texto = document.createElement("p");
  texto.textContent = mensagem;

  let botao = document.createElement("button");
  botao.className = "botao botao-pequeno";
  botao.textContent = "OK";

  caixa.appendChild(texto);
  caixa.appendChild(botao);
  fundo.appendChild(caixa);
  document.body.appendChild(fundo);

  botao.focus();
  botao.addEventListener("click", () => {
    fundo.remove();
    if (typeof aoFechar === "function") aoFechar();
  });
}

function lerUsuarios() {
  let texto = localStorage.getItem("usuarios");
  return texto ? JSON.parse(texto) : {};
}

function salvarUsuarios(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}