document.getElementById('addTaskBtn').addEventListener('click', addTask);

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTaskElement(taskText, 'todo');
    taskInput.value = "";
}

function createTaskElement(text, columnId) {
    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';
    
    taskCard.innerHTML = `
        <span class="delete-btn">✖</span>
        <p>${text}</p>
        <div class="btn-group">
            ${columnId !== 'todo' ? `<button onclick="moveTask(this, 'todo')">Move Left</button>` : ''}
            ${columnId !== 'inprogress' ? `<button onclick="moveTask(this, 'inprogress')">In Progress</button>` : ''}
            ${columnId !== 'done' ? `<button onclick="moveTask(this, 'done')">Move To Done</button>` : ''}
        </div>
    `;

    // Delete functionality
    taskCard.querySelector('.delete-btn').addEventListener('click', () => {
        taskCard.remove();
    });

    document.getElementById(columnId).querySelector('.task-list').appendChild(taskCard);
}

function moveTask(button, targetId) {
    const card = button.closest('.task-card');
    const taskText = card.querySelector('p').innerText;
    card.remove();
    createTaskElement(taskText, targetId);
}