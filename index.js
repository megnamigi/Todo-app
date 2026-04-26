let todos = [];
// DOM
let input = document.getElementById('todo-input');
let addBtn = document.getElementById('add-btn');
let todoList = document.getElementById('todo-list');
let taskCountSpan = document.getElementById('task-count');
let clearBtn = document.getElementById('clear-completed');
let emptyMsg = document.getElementById('empty');
let filterBtns = document.querySelectorAll('.filter-btn');

// Task
function addTodo() {
    let text = input.value.trim();
    if (text !== "") {
        let newTodo = {
            id: Date.now(),
            taskName: text,
            completed: false
        };
        todos.push(newTodo);
        input.value = "";
        renderTodos();
    }
}

function renderTodos(filter = 'all') {
    todoList.innerHTML = ""; 

    // task-count
    let taskCountDiv = document.querySelector('.task-count');
        //хоосон үед
    if (todos.length === 0) {
        emptyMsg.style.display = "block";
        taskCountDiv.style.display = "none";
    } else {
        // өгөгдөлтэй үкд ажиллах
        emptyMsg.style.display = "none";     
        taskCountDiv.style.display = "flex";
    }

    for (let i = 0; i < todos.length; i++) {
        let todo = todos[i];

        // Filter
        if (filter === 'active' && todo.completed) continue;
        if (filter === 'completed' && !todo.completed) continue;

        let li = document.createElement('li');
        li.className = "todo-item";
        if (todo.completed) li.classList.add('completed');

        let leftDiv = document.createElement('div');
        
        let checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.onclick = function() {
            todo.completed = checkbox.checked;
            renderTodos(); 
        };

        let span = document.createElement('span');
        span.innerText = todo.taskName;
        if (todo.completed) span.style.textDecoration = "line-through";

        // Delete нэмэх
        let deleteBtn = document.createElement('button');
        deleteBtn.className = "delete-btn";
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = function() {
            let newTodos = [];
            for (let j = 0; j < todos.length; j++) {
                if (todos[j].id !== todo.id) {
                    newTodos.push(todos[j]);
                }
            }
            todos = newTodos;
            renderTodos();
        };

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);
        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
        
        todoList.appendChild(li);
    }

    updateCount();
}
// task-count шинэчлэх үед
function updateCount() {
    let completedCount = 0;
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].completed === true) {
            completedCount++;
        }
    }
    if (taskCountSpan) {
        taskCountSpan.innerText = completedCount + " of " + todos.length + " tasks completed";
    }
}

addBtn.onclick = addTodo;
input.onkeypress = (e) => { if (e.key === 'Enter') addTodo(); };

clearBtn.onclick = function() {
    let activeTodos = [];
    for (let i = 0; i < todos.length; i++) {
        if (!todos[i].completed) activeTodos.push(todos[i]);
    }
    todos = activeTodos;
    renderTodos();
};

for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].onclick = function() {
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove('active');
        }
        this.classList.add('active');
        renderTodos(this.getAttribute('data-filter'));
    };
}

renderTodos();