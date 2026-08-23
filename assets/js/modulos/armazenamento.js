const CHAVE_TAREFAS = "todo-tarefas";
const CHAVE_IDIOMA = "todo-idioma";

export function carregarTarefas() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) ?? [];
  } catch {
    return [];
  }
}
export function salvarTarefas(tarefas) {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}
export function carregarIdioma() {
  return localStorage.getItem(CHAVE_IDIOMA) || "pt";
}
export function salvarIdioma(idioma) {
  localStorage.setItem(CHAVE_IDIOMA, idioma);
}
