const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const turma = document.getElementById("turma");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");

const cadastrar = document.getElementById("enviar");
const mensagemErro = document.getElementById("mensagemErro");
const listaAlunos = document.getElementById("listaAlunos");
const listaVazia = document.getElementById("listaVazia");

const totalAlunos = document.getElementById("totalAlunos");
const totalAprovados = document.getElementById("totalAprovados");
const totalReprovados = document.getElementById("totalReprovados");

let total = 0;
let aprovados = 0;
let reprovados = 0;

cadastrar.addEventListener("click", (event) => {
  event.preventDefault();
  botaoCadastrar();
});

const limpar = document.getElementById("btnLimpar");

limpar.addEventListener("click", () => {
  mensagemErro.textContent = "";
});

function botaoCadastrar() {
  mensagemErro.textContent = "";

  if (nome.value.trim() === "" || turma.value.trim() === "") {
    mensagemErro.textContent = "Preencha o nome e a turma.";
    return;
  }

  if (idade.value === "" || idade.value <= 0 || idade.value > 120) {
    mensagemErro.textContent = "Digite uma idade válida.";
    return;
  }

  if (nota1.value === "" || nota1.value < 0 || nota1.value > 10) {
    mensagemErro.textContent = "Digite uma primeira nota válida.";
    return;
  }

  if (nota2.value === "" || nota2.value < 0 || nota2.value > 10) {
    mensagemErro.textContent = "Digite uma segunda nota válida.";
    return;
  }

  const media = (Number(nota1.value) + Number(nota2.value)) / 2;

  let situacao = "Reprovado";

  if (media >= 7) {
    situacao = "Aprovado";
    aprovados++;
  } else {
    reprovados++;
  }

  total++;

  const aluno = document.createElement("tr");

  const dados = [
    nome.value,
    idade.value,
    turma.value,
    nota1.value,
    nota2.value,
    media.toFixed(1),
    situacao,
  ];

  for (let i = 0; i < dados.length; i++) {
    const coluna = document.createElement("td");
    coluna.textContent = dados[i];

    if (i === 6) {
      if (situacao === "Aprovado") {
        coluna.classList.add("aprovado");
      } else {
        coluna.classList.add("reprovado");
      }
    }

    aluno.appendChild(coluna);
  }

  const acao = document.createElement("td");
  const excluir = document.createElement("button");

  excluir.textContent = "Excluir";

  excluir.addEventListener("click", () => {
    aluno.remove();
    total--;

    if (situacao === "Aprovado") aprovados--;
    else reprovados--;

    atualizarTotais();

    if (total === 0) {
      listaVazia.textContent = "Nenhum estudante cadastrado ainda.";
    }
  });

  acao.appendChild(excluir);
  aluno.appendChild(acao);

  listaAlunos.appendChild(aluno);

  listaVazia.textContent = "";

  nome.value = "";
  idade.value = "";
  turma.value = "";
  nota1.value = "";
  nota2.value = "";

  atualizarTotais();
}

function atualizarTotais() {
  totalAlunos.textContent = total;
  totalAprovados.textContent = aprovados;
  totalReprovados.textContent = reprovados;
}