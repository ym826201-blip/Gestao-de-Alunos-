const form = document.getElementById("formAluno");
const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const turma = document.getElementById("turma");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const mensagemErro = document.getElementById("mensagemErro");
const listaAlunos = document.getElementById("listaAlunos");

function erro(texto, campo) {
  mensagemErro.textContent = texto;
  campo.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  mensagemErro.textContent = "";

  if (nome.value.trim() === "") return erro("Preencha o nome completo.", nome);
  if (!(idade.value > 0 && idade.value <= 120)) return erro("Preencha uma idade válida.", idade);
  if (turma.value.trim() === "") return erro("Preencha a turma.", turma);
  if (nota1.value === "" || nota1.value < 0 || nota1.value > 10) return erro("Preencha uma primeira nota válida.", nota1);
  if (nota2.value === "" || nota2.value < 0 || nota2.value > 10) return erro("Preencha uma segunda nota válida.", nota2);

  const media = (Number(nota1.value) + Number(nota2.value)) / 2;
  let situacao = "Reprovado";
  if (media >= 7) {
    situacao = "Aprovado";
  }

  const linha = listaAlunos.insertRow();
  linha.className = situacao.toLowerCase();

  [nome.value, idade.value, turma.value, nota1.value, nota2.value, media.toFixed(1), situacao].forEach((valor) => {
    linha.insertCell().textContent = valor;
  });

  const botao = document.createElement("button");
  botao.textContent = "Remover";
  botao.onclick = () => {
    linha.remove();
    atualizarTotais();
  };
  linha.insertCell().appendChild(botao);

  form.reset();
  atualizarTotais();
});

form.addEventListener("reset", () => {
  mensagemErro.textContent = "";
});

function atualizarTotais() {
  const total = listaAlunos.rows.length;
  document.getElementById("totalAlunos").textContent = total;
  document.getElementById("totalAprovados").textContent = listaAlunos.querySelectorAll(".aprovado").length;
  document.getElementById("totalReprovados").textContent = listaAlunos.querySelectorAll(".reprovado").length;
  document.getElementById("tabelaAlunos").hidden = total === 0;
  document.getElementById("listaVazia").hidden = total > 0;
}

atualizarTotais();
