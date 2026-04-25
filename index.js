const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const clearBtn = document.getElementById('clear-completed');
const filterBtns = document.querySelectorAll('.filter-btn');

let todos = []; 

function addTodo() {
    const text = input.value.trim();
    if (text !== "") {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        todos.push(newTodo);
        input.value = "";
        renderTodos();
    }
}

function renderTodos(filter = 'all') {
    todoList.innerHTML = "";
    
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div>
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
                <span>${todo.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        `;
        todoList.appendChild(li);
    });

    updateCount();
}

window.toggleTodo = (id) => {
    todos = todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo);
    renderTodos();
};


window.deleteTodo = (id) => {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
};

function updateCount() {
    const completedCount = todos.filter(t => t.completed).length;
    taskCount.innerText = `${completedCount} of ${todos.length} tasks completed`;
}

clearBtn.onclick = () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
};


filterBtns.forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderTodos(btn.dataset.filter);
    };
});


addBtn.onclick = addTodo;
input.onkeypress = (e) => { if (e.key === 'Enter') addTodo(); };


