import { pegarTarefas, salvarTarefas } from './armazenamento.js';

export function adicionarTarefa(nomeTarefa) {

    let tarefas = pegarTarefas();

    tarefas.push({
        name: nomeTarefa
    });

    salvarTarefas(tarefas);
}

export function removerTarefa(nomeTarefa) {

    let tarefas = pegarTarefas();

    let novasTarefas = tarefas.filter(
        tarefa => tarefa.name !== nomeTarefa
    );

    salvarTarefas(novasTarefas);
}