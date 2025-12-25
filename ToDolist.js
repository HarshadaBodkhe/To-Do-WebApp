let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

function renderTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-text">${task.text}</div>
            <div class="task-time">
                Added: ${task.addedTime}
                ${task.completedTime ? "<br>Completed: " + task.completedTime : ""}
            </div>
            <div class="actions">
                ${!task.completed ? `<button class="complete" onclick="completeTask(${index})">
                    <i class="fa-solid fa-check"></i> Complete
                </button>` : ""}
                <button onclick="editTask(${index})">
                    <i class="fa-solid fa-pen"></i> Edit
                </button>
                <button class="delete" onclick="deleteTask(${index})">
                    <i class="fa-solid fa-trash"></i> Delete
                </button>
            </div>
        `;

        if (task.completed) {
            completedList.appendChild(li);
        } else {
            pendingList.appendChild(li);
        }
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const now = new Date().toLocaleString();

    tasks.push({
        text: text,
        completed: false,
        addedTime: now,
        completedTime: null
    });

    input.value = "";
    renderTasks();
}

function completeTask(index) {
    tasks[index].completed = true;
    tasks[index].completedTime = new Date().toLocaleString();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task", tasks[index].text);
    if (newText && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        renderTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks();
