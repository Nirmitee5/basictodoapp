const date = new Date();

document.getElementById("date").innerText =
date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
});

function addTask() {

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if(taskText === ""){
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-content">
        <div class="task-dot"></div>
        <span class="task-text">${taskText}</span>
      </div>

      <button class="delete-btn"
      onclick="this.parentElement.remove()">
      Delete
      </button>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}