let formCadastro = document.getElementById("formCadastro");
let campoUsuario = document.getElementById("usuario");
let campoSenha = document.getElementById("senha");
let campoConfirmar = document.getElementById("confirmarSenha");

formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let usuario = campoUsuario.value.trim();
  let senha = campoSenha.value;
  let confirmar = campoConfirmar.value;

  if (usuario == "" || senha == "" || confirmar == "") {
    mostrarAlerta("Preencha todos os campos.", "erro");
    return;
  }

  if (usuario.length < 3) {
    mostrarAlerta("O nome de usuário precisa ter pelo menos 3 caracteres.", "erro");
    return;
  }

  if (senha.length < 4) {
    mostrarAlerta("A senha precisa ter pelo menos 4 caracteres.", "erro");
    return;
  }

  if (senha !== confirmar) {
    mostrarAlerta("As senhas não conferem.", "erro");
    return;
  }

  let usuarios = lerUsuarios();
  let jaExiste = Object.keys(usuarios).some(
    (nome) => nome.toLowerCase() == usuario.toLowerCase()
  );

  if (jaExiste) {
    mostrarAlerta("Esse nome de usuário já está em uso.", "erro");
    return;
  }

  usuarios[usuario] = senha;
  salvarUsuarios(usuarios);

  mostrarAlerta("Cadastro realizado com sucesso!", "sucesso", function () {
    window.location.href = "index.html";
  });
});