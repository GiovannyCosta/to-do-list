import {
  criarTarefa,
  alternarTarefa,
  excluirTarefa,
  limparConcluidas,
  filtrarTarefas,
  calcularResumo,
} from "./modulos/tarefas.js";
import { carregarTarefas, salvarTarefas, carregarIdioma, salvarIdioma } from "./modulos/armazenamento.js";
import { traducoes } from "./modulos/traducoes.js";

const elementos = {
  formulario: document.querySelector("#formulario-tarefa"),
  entrada: document.querySelector("#nova-tarefa"),
  prioridade: document.querySelector("#prioridade"),
  lista: document.querySelector("#lista-tarefas"),
  vazio: document.querySelector("#estado-vazio"),
  pendentes: document.querySelector("#quantidade-pendentes"),
  total: document.querySelector("#quantidade-total"),
  porcentagem: document.querySelector("#porcentagem"),
  progresso: document.querySelector("#progresso"),
  barra: document.querySelector(".barra-progresso"),
  filtros: document.querySelector(".filtros"),
  limpar: document.querySelector("#limpar-concluidas"),
  idioma: document.querySelector("#botao-idioma"),
  data: document.querySelector("#data-atual"),
};

let tarefas = carregarTarefas();
let filtroAtual = "todas";
let idiomaAtual = carregarIdioma();

function texto(chave) {
  return traducoes[idiomaAtual][chave];
}
function salvarERenderizar() {
  salvarTarefas(tarefas);
  renderizar();
}

function criarItem(tarefa) {
  const item = document.createElement("li");
  item.className = `tarefa ${tarefa.concluida ? "concluida" : ""}`;
  item.dataset.prioridade = tarefa.prioridade;
  item.innerHTML = `<button class="marcar" data-acao="alternar" aria-label="${texto("concluir")}">${tarefa.concluida ? "✓" : ""}</button><div class="texto-tarefa"><p></p><span>${texto(tarefa.prioridade)}</span></div><button class="excluir" data-acao="excluir" aria-label="${texto("excluir")}">×</button>`;
  item.querySelector("p").textContent = tarefa.texto;
  item.querySelectorAll("button").forEach((botao) => {
    botao.addEventListener("click", () => {
      tarefas =
        botao.dataset.acao === "alternar" ? alternarTarefa(tarefas, tarefa.id) : excluirTarefa(tarefas, tarefa.id);
      salvarERenderizar();
    });
  });
  return item;
}

function traduzirInterface() {
  document.documentElement.lang = idiomaAtual === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-texto]").forEach((elemento) => {
    elemento.textContent = texto(elemento.dataset.texto);
  });
  document.querySelectorAll("[data-placeholder]").forEach((elemento) => {
    elemento.placeholder = texto(elemento.dataset.placeholder);
  });
  document.querySelectorAll("[data-aria]").forEach((elemento) => {
    elemento.setAttribute("aria-label", texto(elemento.dataset.aria));
  });
  elementos.idioma.textContent = idiomaAtual === "pt" ? "EN" : "PT";
  elementos.data.textContent = new Intl.DateTimeFormat(idiomaAtual === "pt" ? "pt-BR" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

function renderizar() {
  elementos.lista.replaceChildren(...filtrarTarefas(tarefas, filtroAtual).map(criarItem));
  const resumo = calcularResumo(tarefas);
  elementos.pendentes.textContent = resumo.pendentes;
  elementos.total.textContent = `${resumo.total} ${texto(resumo.total === 1 ? "tarefa" : "tarefas")}`;
  elementos.porcentagem.textContent = `${resumo.porcentagem}%`;
  elementos.progresso.style.width = `${resumo.porcentagem}%`;
  elementos.barra.setAttribute("aria-valuenow", resumo.porcentagem);
  elementos.vazio.classList.toggle("visivel", filtrarTarefas(tarefas, filtroAtual).length === 0);
}

elementos.formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!elementos.entrada.value.trim()) return;
  tarefas = [criarTarefa(elementos.entrada.value, elementos.prioridade.value), ...tarefas];
  elementos.formulario.reset();
  elementos.entrada.focus();
  salvarERenderizar();
});
elementos.filtros.addEventListener("click", ({ target }) => {
  const botao = target.closest("[data-filtro]");
  if (!botao) return;
  filtroAtual = botao.dataset.filtro;
  document.querySelectorAll(".filtro").forEach((filtro) => filtro.classList.toggle("ativo", filtro === botao));
  renderizar();
});
elementos.limpar.addEventListener("click", () => {
  tarefas = limparConcluidas(tarefas);
  salvarERenderizar();
});
elementos.idioma.addEventListener("click", () => {
  idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";
  salvarIdioma(idiomaAtual);
  traduzirInterface();
  renderizar();
});

traduzirInterface();
renderizar();
