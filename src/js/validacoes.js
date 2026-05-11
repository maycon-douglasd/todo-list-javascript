import { pegarTarefas } from './armazenamento.js';

export function tarefaExiste(nomeTarefa) {

    let tarefas = pegarTarefas();

    return tarefas.some(tarefa => tarefa.name === nomeTarefa);
}