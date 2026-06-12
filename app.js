// DOM Elements
const todoInput = document.getElementById('todo-input');
const todoDate = document.getElementById('todo-date');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const pendingCount = document.getElementById('pending-count');
const clearCompleted = document.getElementById('clear-completed');
const dateDisplay = document.getElementById('date-display');

// Set today's date
const today = new Date();
dateDisplay.innerText = today.toDateString();

// Load todos from local storage
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Add Todo
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const text = todoInput.value;
    const date = todoDate.value;
    
    if (text === '') return alert('Please enter a task!');
    
    const todo = {
        id: Date.now(),
        text: text,
        date: date,
        completed: false
    };
    
    todos.push(todo);
    saveAndRender();
    todoInput.value = '';
    todoDate.value = '';
}

// Render Todos
function renderTodos(filter = 'all') {
    todoList.innerHTML = '';
    
    let filteredTodos = todos;
    if (filter === 'pending') filteredTodos = todos.filter(t => !t.completed);
    if (filter === 'completed') filteredTodos = todos.filter(t => t.completed);
    
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="checkbox" onclick="toggleTodo(${todo.id})"></div>
            <div class="task-content">
                <span>${todo.text}</span>
                <div class="task-date">${todo.date ? 'Due: ' + todo.date : ''}</div>
            </div>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">&times;</button>
        `;
        todoList.appendChild(li);
    });
    
    updateStats();
}

// Toggle Complete
window.toggleTodo = (id) => {
    todos = todos.map(todo => {
        if (todo.id === id) todo.completed = !todo.completed;
        return todo;
    });
    saveAndRender();
};

// Delete Todo
window.deleteTodo = (id) => {
    todos = todos.filter(todo => todo.id !== id);
    saveAndRender();
};

// Filter Buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderTodos(btn.dataset.filter);
    });
});

// Clear Completed
clearCompleted.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.completed);
    saveAndRender();
});

// Update Stats
function updateStats() {
    const pending = todos.filter(t => !t.completed).length;
    pendingCount.innerText = pending;
}

// Save to LocalStorage
function saveAndRender() {
    localStorage.setItem('todos', JSON.stringify(todos));
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    renderTodos(activeFilter);
}

// Initial Render
renderTodos();