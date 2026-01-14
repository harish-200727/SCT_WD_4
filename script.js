function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskList = document.getElementById("taskList");

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.innerHTML = `<strong>${taskInput.value}</strong><br>
                          <small>${taskDate.value}</small>`;

    taskText.onclick = function () {
        taskText.classList.toggle("completed");
    };

    const btnDiv = document.createElement("div");
    btnDiv.className = "task-buttons";

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function () {
        const newTask = prompt("Edit task:", taskInput.value);
        if (newTask !== null) {
            taskText.innerHTML = `<strong>${newTask}</strong><br>
                                  <small>${taskDate.value}</small>`;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function () {
        taskList.removeChild(li);
    };

    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(btnDiv);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}