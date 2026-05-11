import { adicionarTarefa } from './tarefas.js';

import { mostrarTarefas } from './interface.js';

import { tarefaExiste } from './validacoes.js';


const input = document.getElementById("input-new-task");

function novaTarefa() {

    input.style.border = "";

    let valorInput = input.value.trim();

    if (!valorInput) {

        input.style.border = "1px solid red";

        alert("Digite uma tarefa!");

        return;
    }

    if (tarefaExiste(valorInput)) {

        alert("Essa tarefa já existe!");

        return;
    }

    adicionarTarefa(valorInput);

    input.value = "";

    mostrarTarefas();
}

document
    .getElementById("btn-new-task")
    .addEventListener("click", novaTarefa);

mostrarTarefas();





































/*const localStorageKey = 'to-do-list';

function validateExistsNewTask() {
    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
    let inputValue = document.getElementById("input-new-task").value;
    let exists = values.find(x => x.name == inputValue);
    return !exists ? false : true;
}

function newTask() {
    let input = document.getElementById("input-new-task");
    input.style.border = "";

    if (!input.value) {
        input.style.border = "1px solid red";

        alert("Digite uma tarefa para adicionar à lista!");

    } else if (validateExistsNewTask()) {

        alert("Essa tarefa já existe na lista!");

    } else {
        let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
        values.push({
            name: input.value
        });
        localStorage.setItem(localStorageKey, JSON.stringify(values));
        showValues();
    }
    input.value = "";
}

function showValues() {
    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
    let list = document.getElementById("to-do-list");
    list.innerHTML = "";
    for (let i = 0; i < values.length; i++) {
        list.innerHTML += `<li>${values[i].name}<button id="btn-ok" onclick="removeItem('${values[i].name}')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                    class="bi bi-plus-lg" viewBox="0 0 16 16">
                    <path fill-rule="evenodd"
                        d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                </svg></button></li>`;
    }
}

function removeItem(data) {
    let values = JSON.parse(localStorage.getItem(localStorageKey) || "[]");
    let index = values.findIndex(x => x.name === data);

    values.splice(index, 1);
    localStorage.setItem(localStorageKey, JSON.stringify(values));
    showValues();
}

showValues();*/