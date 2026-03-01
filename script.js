let tareas = [
    { id: 1, descripcion: "Estudiar JavaScript", completado: true },
    { id: 2, descripcion: "Hacer ejercicio", completado: false },
    { id: 3, descripcion: "Leer documentación", completado: false }
];

const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const tareasRealizadas = document.getElementById("tareasRealizadas");
const input = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("btnAgregar");

function render() {
    listaTareas.innerHTML = "";

    tareas.forEach(tarea => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = tarea.descripcion;

        if (tarea.completado) {
            span.classList.add("completada");
        }

        const btnCompletar = document.createElement("button");
        btnCompletar.textContent = "✔";
        btnCompletar.onclick = () => cambiarEstado(tarea.id);

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "❌";
        btnEliminar.onclick = () => eliminarTarea(tarea.id);

        li.appendChild(span);
        li.appendChild(btnCompletar);
        li.appendChild(btnEliminar);

        listaTareas.appendChild(li);
    });

    actualizarResumen();
}

function agregarTarea() {
    const descripcion = input.value.trim();

    if (descripcion === "") return;

    const nueva = {
        id: Date.now(),
        descripcion: descripcion,
        completado: false
    };

    tareas.push(nueva);
    input.value = "";
    render();
}

btnAgregar.addEventListener("click", () => {
    agregarTarea();
});

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        agregarTarea();
    }
});

function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    render();
}

function cambiarEstado(id) {
    const tarea = tareas.find(t => t.id === id);
    tarea.completado = !tarea.completado;
    render();
}

function actualizarResumen() {
    totalTareas.textContent = tareas.length;

    const realizadas = tareas.filter(t => t.completado);
    tareasRealizadas.textContent = realizadas.length;
}

render();