import test from "node:test";
import assert from "node:assert/strict";
import { criarTarefa, alternarTarefa, excluirTarefa, limparConcluidas, filtrarTarefas, calcularResumo } from "../assets/js/modulos/tarefas.js";

test("cria uma tarefa pendente", () => { const tarefa = criarTarefa("Estudar JavaScript", "importante"); assert.equal(tarefa.texto, "Estudar JavaScript"); assert.equal(tarefa.concluida, false); assert.equal(tarefa.prioridade, "importante"); });
test("alterna o estado sem alterar a lista original", () => { const tarefa = criarTarefa("Teste"); const original = [tarefa]; const atualizada = alternarTarefa(original, tarefa.id); assert.equal(original[0].concluida, false); assert.equal(atualizada[0].concluida, true); });
test("exclui pelo identificador", () => { const tarefa = criarTarefa("Excluir"); assert.deepEqual(excluirTarefa([tarefa], tarefa.id), []); });
test("remove somente as tarefas concluídas", () => { const primeira = criarTarefa("Primeira"); const segunda = { ...criarTarefa("Segunda"), concluida: true }; assert.deepEqual(limparConcluidas([primeira, segunda]), [primeira]); });
test("filtra pendentes e concluídas", () => { const pendente = criarTarefa("Pendente"); const concluida = { ...criarTarefa("Concluída"), concluida: true }; assert.deepEqual(filtrarTarefas([pendente, concluida], "pendentes"), [pendente]); assert.deepEqual(filtrarTarefas([pendente, concluida], "concluidas"), [concluida]); });
test("calcula o resumo e a porcentagem", () => { const tarefas = [criarTarefa("A"), { ...criarTarefa("B"), concluida: true }]; assert.deepEqual(calcularResumo(tarefas), { total: 2, concluidas: 1, pendentes: 1, porcentagem: 50 }); });
