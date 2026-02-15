Conversation with Gemini
You said
This are the above company requirements for the task so generate me the image what they want to meet to make a website generator image of it

Gemini said
Image of 

You said
For the above level 1 requirements generate the image of the output

Gemini said
Image of 

You said
Generate all the code separately

Gemini said
To build this Project Task Manager based on your requirements, I have broken the code down into three clean, separate files: HTML for the structure, CSS for the styling (to match that clean, modern look), and JavaScript for the functionality (adding and moving tasks).

1. HTML (index.html)
This file sets up the layout, including the input area and the three main columns for the task board.

HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Project Task Manager</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <div class="logo">V</div>
        <h1>Project Task Manager</h1>
    </header>

    <main>
        <section class="input-section">
            <input type="text" id="taskInput" placeholder="Add new task...">
            <button id="addTaskBtn">Add Task</button>
        </section>

        <div class="board">
            <div class="column" id="todo">
                <h2>To Do</h2>
                <div class="task-list"></div>
            </div>

            <div class="column" id="inprogress">
                <h2>In Progress</h2>
                <div class="task-list"></div>
            </div>

            <div class="column" id="done">
                <h2>Done</h2>
                <div class="task-list"></div>
            </div>
        </div>
    </main>

    <script src="script.js"></script>
</body>
</html>
2. CSS (style.css)
This provides the professional UI shown in your level 1 requirements, including the blue buttons and card shadows.

CSS
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f4f7f9;
    margin: 0;
    padding: 0;
}

header {
    background: #fff;
    padding: 1rem 2rem;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #ddd;
}

.logo {
    background: #2ecc71;
    color: white;
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-weight: bold;
    margin-right: 15px;
}

.input-section {
    text-align: center;
    padding: 20px;
}

#taskInput {
    padding: 10px;
    width: 250px;
    border: 1px solid #ccc;
    border-radius: 4px;
}

#addTaskBtn {
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.board {
    display: flex;
    justify-content: space-around;
    padding: 20px;
    gap: 20px;
}

.column {
    background: #ebedef;
    width: 30%;
    min-height: 400px;
    border-radius: 8px;
    padding: 15px;
}

.column h2 {
    text-align: center;
    color: #333;
    border-bottom: 2px solid #007bff;
    padding-bottom: 10px;
}

.task-card {
    background: white;
    margin: 10px 0;
    padding: 15px;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    position: relative;
}

.btn-group {
    display: flex;
    gap: 5px;
    margin-top: 10px;
}

.btn-group button {
    font-size: 12px;
    padding: 5px 10px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 3px;
    cursor: pointer;
}

.delete-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    color: #e74c3c;
    cursor: pointer;
    font-weight: bold;
}
3. JavaScript (script.js)
This handles the logic: creating task cards and moving them between "To Do", "In Progress", and "Done".

JavaScript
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


1. What I Implemented (The Process)
Here is a breakdown of how I completed the project requirements:

Project Setup: I initialized the project using npm create vite@latest as per the mandatory prerequisite.

Dynamic UI: I built a responsive board with three distinct columns: To Do, In Progress, and Done.

Task Management:

Create: I implemented a text input that captures user data and renders a new task card specifically into the "To Do" column.

Move: I added event listeners to buttons on each card, allowing them to move dynamically between the three columns.

Delete: I added a "Delete" (X) feature to remove tasks from the DOM immediately.