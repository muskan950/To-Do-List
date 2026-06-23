let input = document.querySelector("input");
let Add = document.querySelector(".add_btn");
let list = document.querySelector(".list_content");
let total_task = document.querySelector(".total_task");
let complete_task = document.querySelector(".completed_task");
let totalTask = 0;
let completedTask = 0;
let tasksByDate = {};
function addtask() {
  list.style.visibility = "visible";
  let task = document.createElement("div");
  task.classList.add("task");

  let para = document.createElement("p");
  let complete_btn = document.createElement("button");
  complete_btn.innerText = "Completed..";
  complete_btn.classList.add("complete_btn");
  let del_btn = document.createElement("button");
  let hr = document.createElement("hr");
  para.innerText = input.value;
  para.classList.add("p");

  del_btn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
  del_btn.classList.add("del_btn");
  task.append(para);
  task.append(complete_btn);
  task.append(del_btn);
  list.append(task);
  list.append(hr);
  input.value = "";
  totalTask++;
  total_task.innerText = `Total task to do : ${totalTask}`;
  del_btn.addEventListener("click", () => {
    if (para.classList.contains("completed")) {
      completedTask--;
      complete_task.innerText = `Completed : ${completedTask}`;
    }
    totalTask--;
    if (totalTask === 0) {
      total_task.innerText = "Total task to do : 0";
    } else {
      total_task.innerText = `Total task to do : ${totalTask}`;
    }
    task.remove();
    hr.remove();
  });
  complete_btn.addEventListener("click", () => {
    para.classList.toggle("completed");
    if (para.classList.contains("completed")) {
      completedTask++;
    } else {
      completedTask--;
    }

    complete_task.innerText = `Completed: ${completedTask}`;
  });
}
Add.addEventListener("click", addtask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addtask();
  }
  console.log();
});

document.addEventListener("DOMContentLoaded", () => {
  let calendarEl = document.querySelector(".calender");
  let calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    contentHeight: 260,
  });
  calendar.render();
  let cells = document.querySelectorAll(".fc-daygrid-day");
  cells.forEach((cell) => {
    cell.addEventListener("click", () => {
       if(cell.querySelector("input")) return;
      let enter = document.createElement("input");
      enter.type = "Text";
      cell.append(enter);
      enter.focus();
      enter.addEventListener("click", (e) => {
        e.stopPropagation();
      });
      enter.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          let date_task = enter.value;
          let date=cell.dataset.date;
          if (!tasksByDate[date]) {
    tasksByDate[date] = [];
}
tasksByDate[date].push(date_task);

if (!cell.querySelector(".task-dot")) {
    let dot = document.createElement("span");
    dot.classList.add("task-dot");
    cell.append(dot);

    dot.addEventListener("click", (e) => {
        e.stopPropagation();

        let date = cell.dataset.date;

        alert(tasksByDate[date].join("\n"));
    });
}
          enter.remove();
        }
      });
    });
  });
});
