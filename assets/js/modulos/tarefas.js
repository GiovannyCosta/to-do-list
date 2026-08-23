// Funções puras: recebem dados e devolvem novos dados, sem alterar o DOM.
export function criarTarefa(texto, prioridade = "normal") {
  return { id: crypto.randomUUID(), texto: texto.trim(), prioridade, concluida: false, criadaEm: Date.now() };
}

export function alternarTarefa(tarefas, id) {
  return tarefas.map((tarefa) => (tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa));
}

export function excluirTarefa(tarefas, id) {
  return tarefas.filter((tarefa) => tarefa.id !== id);
}
export function limparConcluidas(tarefas) {
  return tarefas.filter((tarefa) => !tarefa.concluida);
}

export function filtrarTarefas(tarefas, filtro) {
  if (filtro === "pendentes") return tarefas.filter((tarefa) => !tarefa.concluida);
  if (filtro === "concluidas") return tarefas.filter((tarefa) => tarefa.concluida);
  return tarefas;
}

export function calcularResumo(tarefas) {
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;
  const total = tarefas.length;
  return {
    total,
    concluidas,
    pendentes: total - concluidas,
    porcentagem: total ? Math.round((concluidas / total) * 100) : 0,
  };
}
