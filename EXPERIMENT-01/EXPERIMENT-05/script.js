// Initial tasks (same as screenshot)
let tasks = [
    "Complete Assignment",
    "Study React",
    "Submit Project"
];

const taskList = document.getElementById("taskList");

// Load initial tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";
        btn.onclick = function () {
            deleteTask(index);
        };

        li.appendChild(btn);
        taskList.appendChild(li);
    });
}

// Add task
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);
    input.value = "";
    renderTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Initial render
renderTasks();