    function permitirArrastrar(ev) {
    ev.dataTransfer.setData("text/plain", ev.target.id);
    }

    function permitirDrop(ev) {
    ev.preventDefault();
    }

    function soltarEnColumna(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData("text/plain");
    const tarea = document.getElementById(id);
    if (tarea) {
        ev.target.closest(".kanban-column").appendChild(tarea);
    }
    }

    function agregarTarea() {
    const input = document.getElementById("nueva-tarea");
    const texto = input.value.trim();
    if (texto === "") return;

    const columna = document.querySelector('.kanban-column[data-status="pendiente"]');
    const nueva = document.createElement("div");
    nueva.className = "tarea";
    const newId = "tarea-" + Date.now();
    nueva.id = newId;
    nueva.textContent = texto;

    nueva.setAttribute("draggable", "true");
    nueva.addEventListener("dragstart", permitirArrastrar);

    columna.appendChild(nueva);
    input.value = "";
    }

    function initKanban() {
    const columnas = document.querySelectorAll(".kanban-column");
    columnas.forEach(col => {
        col.addEventListener("dragover", permitirDrop);
        col.addEventListener("drop", soltarEnColumna);
    });

    document.getElementById("agregar-tarea").addEventListener("click", agregarTarea);

    const tareas = document.querySelectorAll(".kanban-column .tarea");
    tareas.forEach(t => {
        t.setAttribute("draggable", "true");
        t.addEventListener("dragstart", permitirArrastrar);
    });
    }

    document.addEventListener("DOMContentLoaded", initKanban);
