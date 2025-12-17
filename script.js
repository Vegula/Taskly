const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('taskly_tasks')) || [];

function render() {
    localStorage.setItem('taskly_tasks', JSON.stringify(tasks));
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.done) li.classList.add('completed');

        li.innerHTML = `
            <div>
                <span class="task-number">${index + 1}.</span>
                <span style="cursor:pointer" onclick="toggle(${index})">${task.text}</span>
            </div>
            <button class="delete-btn" onclick="del(${index})">Del</button>
        `;
        taskList.appendChild(li);
    });
}

addBtn.onclick = () => {
    if (!taskInput.value) return;
    tasks.push({ text: taskInput.value, done: false });
    taskInput.value = "";
    render();
};

window.toggle = (i) => { tasks[i].done = !tasks[i].done; render(); };
window.del = (i) => { tasks.splice(i, 1); render(); };

render();