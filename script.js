
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskCategory = document.getElementById("taskCategory");
    const dueDate = document.getElementById("dueDate");

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        category: taskCategory.value,
        dueDate: dueDate.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    dueDate.value = "";

    displayTasks();
}

// Display Tasks
function displayTasks() {
    const taskList = document.getElementById("taskList");
    const searchInput = document.getElementById("searchInput");
    const taskFilter = document.getElementById("taskFilter");

    const searchText = searchInput.value.toLowerCase();
    const filterValue = taskFilter.value;

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.name.toLowerCase().includes(searchText) ||
            task.category.toLowerCase().includes(searchText);

        const matchesFilter =
            filterValue === "All" ||
            (filterValue === "Completed" && task.completed) ||
            (filterValue === "Pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    if (filteredTasks.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No tasks found!";
        taskList.appendChild(message);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        const details = document.createElement("div");
        details.className = "task-details";

        const name = document.createElement("strong");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        const category = document.createElement("p");
        category.textContent = "Category: " + task.category;

        const date = document.createElement("p");
        date.textContent = task.dueDate
            ? "Due Date: " + task.dueDate
            : "No due date";

        details.append(name, category, date);

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.className = "complete-btn";

        completeBtn.onclick = () => {
            toggleTask(task.id);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = () => {
            deleteTask(task.id);
        };

        li.append(details, completeBtn, deleteBtn);

        taskList.appendChild(li);
    });

    updateStatistics();
}

// Search functionality is included in displayTasks()

// Complete / Undo Task
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

// Task Statistics
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}

// Initial Display
displayTasks();
