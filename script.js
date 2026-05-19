const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');
let currentFilter = 'all'; 

function addTask() {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text === '') return;

    const taskItem = document.createElement('div');
    taskItem.classList.add('task-item', priority, 'pending');


    taskItem.innerHTML = `
        <span class="task-text" onclick="toggleComplete(this.parentElement)">${text}</span>
        <button class="delete-btn" onclick="this.parentElement.remove(); applyFilter();">Delete</button>
    `;

    taskList.appendChild(taskItem);
    taskInput.value = '';
    
    applyFilter();
}

function toggleComplete(taskElement) {
    if (taskElement.classList.contains('pending')) {
        taskElement.classList.replace('pending', 'completed');
    } else {
        taskElement.classList.replace('completed', 'pending');
    }
    applyFilter();
}

function filterTasks(filterValue, buttonElement) {
    currentFilter = filterValue;
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    buttonElement.classList.add('active');
    
    applyFilter();
}

function applyFilter() {
    const items = taskList.querySelectorAll('.task-item');
    items.forEach(item => {
        if (currentFilter === 'all') {
            item.style.display = 'flex';
        } else if (currentFilter === 'pending' && item.classList.contains('pending')) {
            item.style.display = 'flex';
        } else if (currentFilter === 'completed' && item.classList.contains('completed')) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});