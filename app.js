// DOM Elements Selection
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');

// State Management: Load data from window.localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// Form Submit - Create Task
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    
    if (taskText !== '') {
        const newTodo = {
            id: Date.now(), // Unique ID
            text: taskText,
            completed: false
        };
        
        todos.push(newTodo);
        saveAndRender();
        todoInput.value = '';
    }
});

// Event Delegation for CRUD (Update, Delete, Complete)
todoList.addEventListener('click', (e) => {
    const target = e.target;
    const todoItem = target.closest('.todo-item');
    if (!todoItem) return;
    
    const id = parseInt(todoItem.dataset.id);

    // Complete / Toggle State
    if (target.classList.contains('complete-btn')) {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveAndRender();
    }

    // Delete Task
    if (target.classList.contains('delete-btn')) {
        todos = todos.filter(todo => todo.id !== id);
        saveAndRender();
    }

    // Edit Task text
    if (target.classList.contains('edit-btn')) {
        const todo = todos.find(todo => todo.id === id);
        const newText = prompt("Edit your task:", todo.text);
        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
            saveAndRender();
        }
    }
});

// Filter Buttons Click Handling
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderTodos();
    });
});

// Save to LocalStorage and Refresh View
function saveAndRender() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

// Render UI based on Filter State
function renderTodos() {
    todoList.innerHTML = '';

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true; // 'all'
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <div class="todo-actions">
                <button class="complete-btn">${todo.completed ? 'Undo' : 'Done'}</button>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Initial Render on Page Load
renderTodos();