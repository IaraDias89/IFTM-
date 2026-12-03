let formLogin = document.getElementById("formLogin");
let campoUsuario = document.getElementById("usuario");
let campoSenha = document.getElementById("senha");

formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let usuario = campoUsuario.value.trim();
  let senha = campoSenha.value;

  if (usuario == "" || senha == "") {
    mostrarAlerta("Preencha usuário e senha.", "erro");
    return;
  }

  let usuarios = lerUsuarios();
  let chave = Object.keys(usuarios).find(
    (nome) => nome.toLowerCase() == usuario.toLowerCase()
  );

  if (chave === undefined || usuarios[chave] !== senha) {
    mostrarAlerta("Usuário ou senha inválidos.", "erro");
    return;
  }

  localStorage.setItem("usuarioLogado", chave);
  window.location.href = "jogo.html";
});