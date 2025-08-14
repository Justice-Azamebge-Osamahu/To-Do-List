function addtask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("please enter a task!");
        return;
    }

 const li = document.createElement("li");
 li.textContent = taskText;

 //toggle complete on click
 li.addEventListener("click", function () {
    li.classList.toggle("completed");
 });

 //delete button
 const deleteBtn = document.createElement("span");
 deleteBtn.textContent = "x";
 deleteBtn.className = "delete";
 deleteBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    li.remove();  
 });

 li.appendChild(deleteBtn);
 document.getElementById("taskList").appendChild(li);

 taskInput.value = "";
}