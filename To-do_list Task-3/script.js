document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.querySelector(".add-btn");
  const taskInput = document.querySelector(".user-input");
  const dateInput = document.querySelector(".input-date");
  const mainBox = document.querySelector(".box");

  // Create wrapper div for side-by-side layout
  const sectionWrapper = document.createElement("div");
  sectionWrapper.className = "task-sections";

  const pendingSection = document.createElement("div");
  const completedSection = document.createElement("div");

  pendingSection.className = "section";
  completedSection.className = "section";

  sectionWrapper.appendChild(pendingSection);
  sectionWrapper.appendChild(completedSection);
  mainBox.appendChild(sectionWrapper);

  let tasks = [];

  addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;

    if (text === "") return;

    const task = {
      id: Date.now(),
      text,
      date,
      completed: false
    };

    tasks.push(task);
    taskInput.value = "";
    dateInput.value = "";
    renderTasks();
  });
pendingSection.innerHTML = "<h2>Pending Tasks</h2>";
completedSection.innerHTML = "<h2>Completed Tasks</h2>";
  function renderTasks() {
    pendingSection.innerHTML = "<h2>Pending Tasks</h2>";
    completedSection.innerHTML = "<h2>Completed Tasks</h2>";

    tasks.forEach((task) => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task";

      const textSpan = document.createElement("span");
      textSpan.textContent = `${task.text}${task.date ? " - " + task.date : ""}`;

      const completeBtn = document.createElement("button");
      completeBtn.textContent = task.completed ? "Undo" : "Complete";
      completeBtn.onclick = () => {
        task.completed = !task.completed;
        renderTasks();
      };

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = () => {
        const newText = prompt("Edit task text:", task.text);
        if (newText !== null) {
          task.text = newText.trim();
        }
        const newDate = prompt("Edit date (YYYY-MM-DD):", task.date);
        if (newDate !== null) {
          task.date = newDate.trim();
        }
        renderTasks();
      };

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        renderTasks();
      };

      taskDiv.appendChild(textSpan);
      taskDiv.appendChild(completeBtn);
      taskDiv.appendChild(editBtn);
      taskDiv.appendChild(deleteBtn);

      if (task.completed) {
        completedSection.appendChild(taskDiv);
      } else {
        pendingSection.appendChild(taskDiv);
      }
    });
  }
});
