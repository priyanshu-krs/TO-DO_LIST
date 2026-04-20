let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let search = "";

const input = document.getElementById("taskInput");
const list = document.getElementById("list");

document.getElementById("search").oninput = e => {
  search = e.target.value.toLowerCase();
  render();
};

input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
};

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  let done = 0;

  tasks.forEach((t, i) => {
    if (t.done) done++;

    if (filter==="active" && t.done) return;
    if (filter==="done" && !t.done) return;
    if (!t.text.toLowerCase().includes(search)) return;

    let li = document.createElement("li");
    li.className = t.done ? "done" : "";

    li.innerHTML = `
      <span onclick="toggle(${i})">${t.text}</span>
      <div>
        <span onclick="edit(${i})">✏️</span>
        <span onclick="remove(${i})">❌</span>
      </div>
    `;

    list.appendChild(li);
  });

  let percent = tasks.length ? (done/tasks.length)*100 : 0;
  document.getElementById("progress").style.width = percent+"%";
  document.getElementById("count").innerText = `${done}/${tasks.length}`;
}

function addTask() {
  if (!input.value.trim()) return;

  tasks.push({
    text: input.value,
    done: false,
    date: new Date().toLocaleString()
  });

  input.value="";
  save();
  render();
}

function toggle(i){ tasks[i].done=!tasks[i].done; save(); render();}
function remove(i){ tasks.splice(i,1); save(); render();}

function edit(i){
  let t = prompt("Edit task:", tasks[i].text);
  if(t){ tasks[i].text=t; save(); render();}
}

function clearDone(){
  tasks = tasks.filter(t=>!t.done);
  save(); render();
}

function setFilter(f){ filter=f; render(); }

function exportData(){
  let data = "data:text/json," + encodeURIComponent(JSON.stringify(tasks));
  let a = document.createElement("a");
  a.href = data;
  a.download = "tasks.json";
  a.click();
}

render();