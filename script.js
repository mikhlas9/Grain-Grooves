// Kanban Board Application
let tasks = [];
let draggedElement = null;
let editingTaskId = null;

// DOM Elements
const addTaskBtn = document.getElementById('addTaskBtn');
const taskModal = document.getElementById('taskModal');
const closeModal = document.getElementById('closeModal');
const saveTask = document.getElementById('saveTask');
const cancelTask = document.getElementById('cancelTask');
const taskTitle = document.getElementById('taskTitle');
const taskDesc = document.getElementById('taskDesc');
const modalTitle = document.getElementById('modalTitle');

// Initialize
function init() {
    loadTasks();
    renderBoard();
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    addTaskBtn.addEventListener('click', openAddModal);
    closeModal.addEventListener('click', closeTaskModal);
    cancelTask.addEventListener('click', closeTaskModal);
    saveTask.addEventListener('click', saveTaskData);

    // Close modal on outside click
    taskModal.addEventListener('click', (e) => {
        if (e.target === taskModal) closeTaskModal();
    });

    // Setup drag and drop for columns
    const columns = document.querySelectorAll('.card-container');
    columns.forEach(column => {
        column.addEventListener('dragover', handleDragOver);
        column.addEventListener('drop', handleDrop);
        column.addEventListener('dragleave', handleDragLeave);
    });
}

// Modal Functions
function openAddModal() {
    editingTaskId = null;
    modalTitle.textContent = 'New Order';
    taskTitle.value = '';
    taskDesc.value = '';
    taskModal.classList.add('active');
    taskTitle.focus();
}

function openEditModal(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    editingTaskId = id;
    modalTitle.textContent = 'Edit Order';
    taskTitle.value = task.title;
    taskDesc.value = task.description;
    taskModal.classList.add('active');
    taskTitle.focus();
}

function closeTaskModal() {
    taskModal.classList.remove('active');
    editingTaskId = null;
}

function saveTaskData() {
    const title = taskTitle.value.trim();
    const description = taskDesc.value.trim();

    if (!title) {
        alert('Please enter an order name');
        return;
    }

    if (editingTaskId) {
        // Edit existing task
        const task = tasks.find(t => t.id === editingTaskId);
        if (task) {
            task.title = title;
            task.description = description;
        }
    } else {
        // Create new task
        const newTask = {
            id: Date.now().toString(),
            title: title,
            description: description,
            column: 'received',
            createdAt: new Date().toISOString()
        };
        tasks.push(newTask);
    }

    saveTasks();
    renderBoard();
    closeTaskModal();
}

// Task Management
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this order?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderBoard();
    }
}

// Drag and Drop Functions
function handleDragStart(e) {
    draggedElement = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.innerHTML);
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');

    // Remove drag-over class from all columns
    document.querySelectorAll('.card-container').forEach(col => {
        col.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }

    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('drag-over');
    return false;
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }

    e.currentTarget.classList.remove('drag-over');

    if (draggedElement) {
        const taskId = draggedElement.dataset.id;
        const newColumn = e.currentTarget.dataset.column;

        // Update task column
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.column = newColumn;
            saveTasks();
            renderBoard();
        }
    }

    return false;
}

// Render Functions
function renderBoard() {
    const columns = ['received', 'production', 'shipping'];

    columns.forEach(columnId => {
        const container = document.getElementById(columnId);
        const columnTasks = tasks.filter(t => t.column === columnId);

        // Update count
        document.getElementById(`count-${columnId}`).textContent = columnTasks.length;

        // Clear container
        container.innerHTML = '';

        // Render tasks
        columnTasks.forEach(task => {
            const card = createTaskCard(task);
            container.appendChild(card);
        });
    });
}

function createTaskCard(task) {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.draggable = true;
    card.dataset.id = task.id;

    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);

    card.innerHTML = `
        <div class="task-header">
            <div class="task-title">${escapeHtml(task.title)}</div>
            <div class="task-actions">
                <button class="btn-icon edit-btn" data-id="${task.id}" title="Edit">✏️</button>
                <button class="btn-icon delete-btn" data-id="${task.id}" title="Delete">🗑️</button>
            </div>
        </div>
        ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
    `;

    // Add event listeners for edit and delete
    card.querySelector('.edit-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openEditModal(task.id);
    });

    card.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(task.id);
    });

    return card;
}

// LocalStorage Functions
function saveTasks() {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks));
}

function loadTasks() {
    const stored = localStorage.getItem('kanbanTasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app
init();