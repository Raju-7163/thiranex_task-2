
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("search");

const themeBtn = document.getElementById("themeBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const dashboardBtn=document.getElementById("dashboardBtn");
const addTaskMenu=document.getElementById("addTaskMenu");
const pendingMenu=document.getElementById("pendingMenu");
const completedMenu=document.getElementById("completedMenu");
const clearCompleted=document.getElementById("clearCompleted");
const themeMenu=document.getElementById("themeMenu");

let tasks=[];
let currentFilter="all";
let editingTaskId=null;
addTaskBtn.addEventListener("click",addTask);
searchInput.addEventListener("input", renderTasks);
console.log(themeBtn);
themeBtn.addEventListener("click",toggleTheme);

filterButtons.forEach(function(button){
    button.addEventListener("click", function(){
        currentFilter = button.dataset.filter;

filterButtons.forEach(function(btn){
    btn.classList.remove("active");
});

button.classList.add("active");

renderTasks();
    });
});

function addTask(){
     const taskText=taskInput.value;
     const taskCategory=category.value;
     const taskPriority = priority.value;
     const taskDueDate = dueDate.value;
    // console.log(taskText)
    // console.log(typeof taskText);
    if(taskText.trim()==""){
     alert("please enter a task");
     return;
    }

    // Create Task Object
if(editingTaskId){

    tasks.forEach(function(task){

        if(task.id === editingTaskId){

            task.text = taskText;
            task.category = taskCategory;
            task.priority = taskPriority;
            task.dueDate = taskDueDate;

        }

    });

    editingTaskId = null;

    addTaskBtn.textContent = "Add Task";

}
else{

    const task = {

        id: Date.now(),
        text: taskText,
        category: taskCategory,
        priority: taskPriority,
        dueDate: taskDueDate,
        completed:false

    };
tasks.push(task);
}
helper();
taskInput.value="";
category.selectedIndex=0;
priority.selectedIndex=0;
dueDate.value="";
}
 
function renderTasks(){
    taskList.innerHTML = "";

const searchText = searchInput.value.toLowerCase();

const filteredTasks = tasks.filter(function(task){
    const matchesSearch = task.text
        .toLowerCase()
        .includes(searchText);
    let matchesFilter = false;
    if(currentFilter === "all"){
        matchesFilter = true;
    }
    else if(currentFilter === "pending"){
        matchesFilter = !task.completed;
    }
    else if(currentFilter === "completed"){
        matchesFilter = task.completed;
    }
    return matchesSearch && matchesFilter;

});

if(filteredTasks.length === 0){
    taskList.innerHTML = "<p>No tasks found.</p>";
    return;
}

filteredTasks.forEach(function(task){
        taskList.innerHTML += `
    <div class="task-card ${task.completed ? "completed" : ""}">

    <div class="task-left">

       <input
    type="checkbox"
    ${task.completed ? "checked" : ""}
    onchange="toggleTask(${task.id})">

        <div class="task-details">

            <h3>${task.text}</h3>

            <p>${task.category}</p>

        </div>

    </div>

    <div class="task-right">

        <span class="priority ${task.priority.toLowerCase()}">
            ${task.priority}
        </span>

        <span class="date">
            ${task.dueDate}
        </span>

        <button
        class="edit-btn"
        onclick="editTask(${task.id})">
        Edit
    </button>

        <button class="delete-btn" onclick="deleteTask(${task.id})">
            Delete
        </button>
    </div>

</div>
`;
    })
}

function editTask(id){

    const task = tasks.find(function(task){

        return task.id === id;

    });

    if(!task) return;

    taskInput.value = task.text;
    category.value = task.category;
    priority.value = task.priority;
    dueDate.value = task.dueDate;

    editingTaskId = id;

    addTaskBtn.textContent = "Update Task";

}
function deleteTask(id){
    tasks = tasks.filter(function(task){

    return task.id !== id;

});

 helper();
}

function toggleTask(id){
    tasks.forEach(function(task){
        if(task.id==id){
            task.completed=!task.completed;
        }
    });
    helper();
}

function updateOverview(){

    const total = tasks.length;

    const completed = tasks.filter(function(task){
        return task.completed;
    }).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

}
function helper(){
    renderTasks();
    updateOverview();
    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
 
function loadTasks(){
    const storedTasks = localStorage.getItem("tasks");
    if(storedTasks){
        tasks = JSON.parse(storedTasks);
        renderTasks();
        updateOverview();
    }
}

function toggleTheme(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.textContent = "☀️";

    }
    else{

        localStorage.setItem("theme","light");

        themeBtn.textContent = "🌙";

    }

}



loadTasks();
const savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}
// ================= Sidebar =================

// Dashboard
dashboardBtn.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
});

// Pending
pendingMenu.addEventListener("click", function () {
    currentFilter = "pending";
    renderTasks();
});

// Completed
completedMenu.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
});

// Add Task (scroll to form)
addTaskMenu.addEventListener("click", function () {
    document.querySelector(".task-form").scrollIntoView({
        behavior: "smooth"
    });
});

// Clear Completed
clearCompleted.addEventListener("click", function () {

    tasks = tasks.filter(function(task){
        return !task.completed;
    });

    renderTasks();
    updateOverview();
    saveTasks();

});

// Theme
themeMenu.addEventListener("click", toggleTheme);