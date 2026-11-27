const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const turma = document.getElementById("turma");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");

const cadastrar = document.getElementById("enviar");
const limpar = document.getElementById("btnLimpar");

const mensagemErro = document.getElementById("mensagemErro");
const listaAlunos = document.getElementById("listaAlunos");
const listaVazia = document.getElementById("listaVazia");

const totalAlunos = document.getElementById("totalAlunos");
const totalAprovados = document.getElementById("totalAprovados");
const totalReprovados = document.getElementById("totalReprovados");

if (nome.value.trim() === "") {
  message = "Por favor, preencha o nome completo.";
  nome.focus();
  return;


  
}

if (idade <= 0 || idade > 120) {
  message = "Por favor, preencha uma idade válida.";
  idade.value();
  return;
}
if (turma.value.trim() === "") {
  message = "Por favor, preencha a turma.";
  turma.focus();
  return;
}

if (nota1 < 0 || nota1 > 10) {
  message = "Por favor, preencha uma nota válida para a primeira nota.";
  nota1.focus();
  return;
}

if (nota2 < 0 || nota2 > 10) {
  message = "Por favor, preencha uma nota válida para a segunda nota.";
  nota2.focus();
  return;
}

cadastrar.addEventListener("click", () => {
  botaoCadastrar();
});

function botaoCadastrar() {
  mensagemErro.textContent = "";

  if (nome.value.trim() === "") {
    mensagemErro.textContent = "Por favor, preencha o nome completo.";
    nome.focus();
    return;
  }

  if (
    Number(idade.value) <= 0 ||
    Number(idade.value) > 120 ||
    idade.value === ""
  ) {
    mensagemErro.textContent = "Por favor, preencha uma idade válida.";
    idade.focus();
    return;
  }

  if (turma.value.trim() === "") {
    mensagemErro.textContent = "Por favor, preencha a turma.";
    turma.focus();
    return;
  }

  if (
    nota1.value === "" ||
    Number(nota1.value) < 0 ||
    Number(nota1.value) > 10
  ) {
    mensagemErro.textContent = "Preencha uma primeira nota válida.";
    nota1.focus();
    return;
  }

  if (
    nota2.value === "" ||
    Number(nota2.value) < 0 ||
    Number(nota2.value) > 10
  ) {
    mensagemErro.textContent = "Preencha uma segunda nota válida.";
    nota2.focus();
    return;
  }

  const media = (Number(nota1.value) + Number(nota2.value)) / 2;

  let situacao = "";

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  const aluno = document.createElement("li");

  aluno.textContent =
    nome.value +
    " - " +
    turma.value +
    " - Média: " +
    media.toFixed(1) +
    " - " +
    situacao;

  listaAlunos.appendChild(aluno);

  listaVazia.textContent = "";

  nome.value = "";
  idade.value = "";
  turma.value = "";
  nota1.value = "";
  nota2.value = "";

  atualizarTotais();
}
