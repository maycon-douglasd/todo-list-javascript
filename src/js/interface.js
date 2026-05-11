import { pegarTarefas } from './armazenamento.js';

import { removerTarefa } from './tarefas.js';

export function mostrarTarefas() {

    let lista = document.getElementById("to-do-list");

    lista.innerHTML = "";

    let tarefas = pegarTarefas();

    tarefas.forEach(tarefa => {

        let item = document.createElement("li");

        let texto = document.createElement("span");

        texto.innerText = tarefa.name;

        let botao = document.createElement("button");

        botao.classList.add("btn-remover");

        botao.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="16"
         height="16"
         fill="currentColor"
         class="bi bi-check-lg"
         viewBox="0 0 16 16">

        <path d="M13.485 1.929a.75.75 0 0 1 0 1.06L6.06 10.414a.75.75 0 0 1-1.06 0L2.515 7.93a.75.75 0 1 1 1.06-1.06l1.894 1.893 6.895-6.894a.75.75 0 0 1 1.06 0z"/>
    </svg>
`;

        botao.addEventListener("click", () => {

            removerTarefa(tarefa.name);

            mostrarTarefas();
        });

        item.appendChild(texto);

        item.appendChild(botao);

        lista.appendChild(item);
    });
}