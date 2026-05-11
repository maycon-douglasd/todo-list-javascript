const chaveLocalStorage = 'to-do-list';

export function pegarTarefas() {
    return JSON.parse(localStorage.getItem(chaveLocalStorage) || "[]");
}

export function salvarTarefas(tarefas) {
    localStorage.setItem(chaveLocalStorage, JSON.stringify(tarefas));
}

