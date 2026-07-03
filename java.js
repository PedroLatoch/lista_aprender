const Texto = document.getElementById("taskInput");
const List = document.getElementById("taskList");
const adicionar = document.getElementById("addTaskButton");
const editar = document.getElementById("editTaskButton");

let tarefaEditada = null;

function addTask() {
  const taskText = Texto.value.trim();

  if (taskText === "") {
    return;
  }

  if (tarefaEditada) {
    tarefaEditada.textContent = taskText;
    tarefaEditada.classList.remove("selected");
    tarefaEditada = null;
    adicionar.textContent = "Adicionar";
  } else {
    const li = document.createElement("li");
    li.textContent = taskText;

    li.addEventListener("click", function () {
      List.querySelectorAll("li").forEach(function (item) {
        item.classList.remove("selected");
      });

      li.classList.add("selected");
    });

    List.appendChild(li);
  }

  Texto.value = "";
}

function editTask() {
  tarefaEditada = List.querySelector("li.selected");

  if (tarefaEditada) {
    Texto.value = tarefaEditada.textContent;
    adicionar.textContent = "Salvar";
  } else {
    alert("Selecione uma tarefa para editar.");
  }
}

adicionar.addEventListener("click", addTask);
editar.addEventListener("click", editTask);