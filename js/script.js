// Ambil elemen DOM
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterAll = document.getElementById('filterAll');

// Array untuk menyimpan tasks
let tasks = [];

// Load tasks dari localStorage saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
});

// Event listener untuk tombol tambah
addBtn.addEventListener('click', addTask);

// Event listener untuk Enter key pada input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Event listener untuk filter
filterAll.addEventListener('click', () => {
    renderTasks();
});

// Fungsi untuk menambah task
function addTask() {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    const task = {
        id: Date.now(),
        text: taskText,
        date: taskDate || 'No date',
        completed: false
    };
    
    tasks.push(task);
    saveTasks();
    renderTasks();
    
    // Reset input
    taskInput.value = '';
    dateInput.value = '';
    taskInput.focus();
}

// Fungsi untuk render tasks
function renderTasks() {
    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="text-center py-10 text-sm" style="color: rgba(255, 255, 255, 0.4);">No task found</div>';
        return;
    }
    
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'grid grid-cols-12 gap-3 px-5 py-4 border-b items-center hover:bg-white/5 transition animate-slideIn';
        taskItem.style.borderColor = 'rgba(255, 255, 255, 0.05)';
        
        taskItem.innerHTML = `
            <div class="col-span-4 text-sm ${task.completed ? 'line-through' : ''}" style="color: ${task.completed ? 'rgba(255, 255, 255, 0.4)' : '#ffffff'};">${task.text}</div>
            <div class="col-span-3 text-sm" style="color: #94a3b8;">${task.date}</div>
            <div class="col-span-2 flex items-center">
                <input 
                    type="checkbox" 
                    class="w-5 h-5 cursor-pointer" 
                    style="accent-color: #8b5cf6;"
                    ${task.completed ? 'checked' : ''} 
                    onchange="toggleTask(${task.id})"
                >
            </div>
            <div class="col-span-3 flex gap-2">
                <button 
                    class="px-3 py-1.5 border rounded text-xs transition"
                    style="background: rgba(59, 130, 246, 0.3); border-color: rgba(59, 130, 246, 0.5); color: #93c5fd;"
                    onmouseover="this.style.background='rgba(59, 130, 246, 0.5)'; this.style.color='#ffffff';"
                    onmouseout="this.style.background='rgba(59, 130, 246, 0.3)'; this.style.color='#93c5fd';"
                    onclick="editTask(${task.id})"
                >
                    Edit
                </button>
                <button 
                    class="px-3 py-1.5 border rounded text-xs transition"
                    style="background: rgba(239, 68, 68, 0.3); border-color: rgba(239, 68, 68, 0.5); color: #fca5a5;"
                    onmouseover="this.style.background='rgba(239, 68, 68, 0.5)'; this.style.color='#ffffff';"
                    onmouseout="this.style.background='rgba(239, 68, 68, 0.3)'; this.style.color='#fca5a5';"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>
            </div>
        `;
        
        taskList.appendChild(taskItem);
    });
}

// Fungsi untuk toggle status task
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Fungsi untuk edit task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        const newText = prompt('Edit task:', task.text);
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            saveTasks();
            renderTasks();
        }
    }
}

// Fungsi untuk delete task
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }
}

// Fungsi untuk save tasks ke localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk load tasks dari localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}