// ===== OBTENER ELEMENTOS DEL HTML =====

// Input donde el usuario escribe la tarea
const taskInput = document.getElementById("taskInput");

// Botón para agregar tareas
const addTaskBtn = document.getElementById("addTaskBtn");

// Lista donde se mostrarán las tareas
const taskList = document.getElementById("taskList");


// ===== ARRAY PARA GUARDAR TAREAS =====
let tasks = [];


// =====================================================
// CARGAR TAREAS DEL LOCALSTORAGE AL INICIAR LA PAGINA
// =====================================================
window.onload = () => {

    // Obtener tareas guardadas
    const storedTasks = localStorage.getItem("tasks");

    // Verificar si existen tareas guardadas
    if(storedTasks){

        // Convertir texto JSON a array
        tasks = JSON.parse(storedTasks);

        // Mostrar tareas en pantalla
        renderTasks();
    }
};



// =====================================================
// FUNCION PARA GUARDAR EN LOCALSTORAGE
// =====================================================
function saveTasks(){

    // Convertir array a JSON y guardar
    localStorage.setItem("tasks", JSON.stringify(tasks));
}



// =====================================================
// FUNCION PARA MOSTRAR TAREAS
// =====================================================
function renderTasks(){

    // Limpiar lista antes de volver a dibujar
    taskList.innerHTML = "";

    // Recorrer todas las tareas
    tasks.forEach((task, index) => {

        // Crear elemento LI
        const li = document.createElement("li");

        // Agregar clase CSS
        li.classList.add("task");

        // Insertar contenido HTML
        li.innerHTML = `
            <span>${task}</span>

            <div class="buttons">

                <button class="edit-btn" onclick="editTask(${index})">
                    Editar
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Eliminar
                </button>

            </div>
        `;

        // Agregar tarea a la lista
        taskList.appendChild(li);
    });
}



// =====================================================
// AGREGAR TAREA
// =====================================================
addTaskBtn.addEventListener("click", () => {

    // Obtener texto del input
    const taskText = taskInput.value.trim();

    // Validar que no esté vacío
    if(taskText === ""){
        alert("Por favor escribe una tarea");
        return;
    }

    // Agregar tarea al array
    tasks.push(taskText);

    // Guardar en localStorage
    saveTasks();

    // Mostrar tareas actualizadas
    renderTasks();

    // Limpiar input
    taskInput.value = "";
});



// =====================================================
// ELIMINAR TAREA
// =====================================================
function deleteTask(index){

    // Eliminar tarea según posición
    tasks.splice(index, 1);

    // Guardar cambios
    saveTasks();

    // Volver a renderizar
    renderTasks();
}



// =====================================================
// EDITAR TAREA
// =====================================================
function editTask(index){

    // Pedir nuevo texto
    const newTask = prompt("Editar tarea:", tasks[index]);

    // Validar que no esté vacío
    if(newTask !== null && newTask.trim() !== ""){

        // Reemplazar tarea
        tasks[index] = newTask.trim();

        // Guardar cambios
        saveTasks();

        // Actualizar pantalla
        renderTasks();
    }
}