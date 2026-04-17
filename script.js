const form = document.getElementById('task-form');
const input = document.getElementById('new-task-input');

const taskList = document.getElementById('lista-de-tarefas');

const countSpan = document.getElementById('task-count');
const completedSpan = document.getElementById('completed-count');

// funcao atulaizar tarefas concluidas
function atualizarConcluidas() {
    const tarefasConcluidas = document.querySelectorAll('.completed').length;
    completedSpan.textContent = tarefasConcluidas;
}

// formulario 
form.addEventListener('submit', function(event) {
    event.preventDefault(); // erro 2: add preventdefault 
    addTask(); //chama funcao
});

function addTask() {
    const taskText = input.value;
    
    // Criação dos blocos visuais da Tarefa
    const li = document.createElement('li');
    
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    
    const actionDiv = document.createElement('div');
    actionDiv.className = 'actions';
    
    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.className = 'btn-edit';
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.className = 'btn-delete';
    
    // Montando a família DOM da linha
    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(delBtn);
    li.appendChild(textSpan);
    li.appendChild(actionDiv);
    taskList.appendChild(li);    // erro 3: add tarefa na lista de tarefas

    // Evento para completar
    li.addEventListener('click', function(event) {
    // erro 4: Impede marcar como concluída ao clicar nos botões de editar ou deletar
    if (
        event.target.classList.contains('btn-edit') ||
        event.target.classList.contains('btn-delete')
    ) return;
    li.classList.toggle('completed');
    atualizarConcluidas(); // Atualiza o contador de tarefas concluídas, se existir essa função
});

    editBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation(); //erro 5: Impede que o clique no botão de editar marque a tarefa como concluída
        const newVal = prompt('Edite a tarefa:', textSpan.textContent);
        if (newVal !== null && newVal !== '') {
            textSpan.textContent = newVal; 
        }
    });

    delBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation();
        li.remove();
        countSpan.textContent = Number(countSpan.textContent) - 1;
        atualizarConcluidas(); // Atualiza o contador de tarefas concluídas, se existir essa função
    });

    // atualiza o contador 
    const currentCount = Number(countSpan.textContent);  //erro 6: converte o valor do contador
    const newCount = currentCount + 1; 
    
    countSpan.textContent = newCount;
    
    // Limpa barra de preenchimento
    input.value = '';
}
