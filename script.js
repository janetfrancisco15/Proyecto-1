let tasks = [];
let editId = null;

const taskForm = document.getElementById('task-form');
const tasksWrapper = document.getElementById('tasks-wrapper');
const errorMsg = document.getElementById('error-message');


document.addEventListener('DOMContentLoaded', () => {
    cargarTareas();
    renderizarTareas();
    

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('due-date').setAttribute('min', today);
});


taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('due-date').value;
    const priority = document.getElementById('priority').value;

    
    const selectedDate = new Date(date);
    const currentDate = new Date();
    currentDate.setHours(0,0,0,0);

    if (selectedDate < currentDate) {
        errorMsg.innerText = "La fecha no puede ser anterior al día actual.";
        return;
    }

    errorMsg.innerText = "";

    if (editId) {
        
        tasks = tasks.map(t => t.id === editId ? { ...t, title, description, date, priority } : t);
        editId = null;
        document.getElementById('submit-btn').innerText = "Agregar Tarea";
    } else {
        
        const newTask = {
            id: Date.now(),
            title,
            description,
            date,
            priority,
            completed: false
        };
        tasks.push(newTask);
    }

    guardarTareas();
    renderizarTareas();
    taskForm.reset();
});



function guardarTareas() {
    localStorage.setItem('tasks_data', JSON.stringify(tasks));
}

function cargarTareas() {
    const data = localStorage.getItem('tasks_data');
    tasks = data ? JSON.parse(data) : [];
}

function renderizarTareas() {
    tasksWrapper.innerHTML = '';

    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = `task-card ${task.completed ? 'completed' : ''}`;
        
        card.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p><strong>Fecha:</strong> ${task.date}</p>
            <p><strong>Prioridad:</strong> <span class="priority-${task.priority}">${task.priority}</span></p>
            <div class="actions">
                <button class="btn-complete" onclick="toggleComplete(${task.id})">
                    ${task.completed ? 'Desmarcar' : 'Completar'}
                </button>
                <button class="btn-edit" onclick="editTask(${task.id})" ${task.completed ? 'disabled' : ''}>Editar</button>
                <button class="btn-delete" onclick="deleteTask(${task.id})">Eliminar</button>
            </div>
        `;
        tasksWrapper.appendChild(card);
    });
}



function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    guardarTareas();
    renderizarTareas();
}

function deleteTask(id) {
    if (confirm("¿Estás seguro de que deseas eliminar esta tarea?")) {
        tasks = tasks.filter(t => t.id !== id);
        guardarTareas();
        renderizarTareas();
    }
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('title').value = task.title;
        document.getElementById('description').value = task.description;
        document.getElementById('due-date').value = task.date;
        document.getElementById('priority').value = task.priority;
        
        editId = id;
        document.getElementById('submit-btn').innerText = "Guardar Cambios";
        window.scrollTo(0, 0);
    }
} 