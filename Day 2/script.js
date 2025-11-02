// Task 1 - Change Text Button
let changeBtn = document.getElementById("changeBtn");
let textElement = document.getElementById("text");

changeBtn.addEventListener("click", function () {
  textElement.innerHTML = "You clicked the button!";
  textElement.style.color = "blue";
});


// TODO List Logic
let todoInput = document.getElementById("todoInput");
let addTodoBtn = document.getElementById("addTodoBtn");
let todoList = document.getElementById("todoList");

addTodoBtn.addEventListener("click", function() {
  let task = todoInput.value;

  if (task !== "") {
    let li = document.createElement("li");
    li.textContent = task;
    todoList.appendChild(li);
    todoInput.value = ""; 
  }
});
