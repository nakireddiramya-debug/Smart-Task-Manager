const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
form.addEventListener("submit", async (e) => {
e.preventDefault();
const task = {
title: document.getElementById("title").value,
description: document.getElementById("description").value,
dueDate: document.getElementById("dueDate").value
};
await fetch("/tasks/add",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(task)
});
form.reset();
loadTasks();
});
async function loadTasks(){
const res = await fetch("/tasks");
const data = await res.json();
taskList.innerHTML="";
data.forEach(task => {
const li = document.createElement("li");
li.innerHTML = `
<b>${task.title}</b><br>
Description: ${task.description || "No Description"}<br>
Due Date: ${task.dueDate ? task.dueDate.split("T")[0] : "No Date"}<br>
<button onclick="editTask('${task._id}','${task.title}','${task.description}','${task.dueDate}')">Edit</button>
<button onclick="deleteTask('${task._id}')">Delete</button>
<hr>
`;
taskList.appendChild(li);
if(task.dueDate){
const today = new Date().toISOString().split("T")[0];
const taskDate = task.dueDate.split("T")[0];
if(today === taskDate){
alert("Reminder: "+task.title+" is due today!");
}
}
});
}
async function deleteTask(id){
await fetch(`/tasks/${id}`,{method:"DELETE"});
loadTasks();
}
async function editTask(id,oldTitle,oldDescription,oldDate){
const newTitle = prompt("Edit Title",oldTitle);
const newDescription = prompt("Edit Description",oldDescription);
const newDate = prompt("Edit Due Date YYYY-MM-DD",oldDate ? oldDate.split("T")[0] : "");
if(!newTitle) return;
await fetch(`/tasks/${id}`,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
title:newTitle,
description:newDescription,
dueDate:newDate
})
});
loadTasks();
}
loadTasks();