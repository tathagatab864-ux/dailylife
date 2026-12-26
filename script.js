
function getData(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function addItem(inputId, key, listId) {
    const input = document.getElementById(inputId);
    const text = input.value.trim();

    if (!text) {
        alert("Please enter something!");
        return;
    }

    const data = getData(key);
    data.push({ text: text });

    saveData(key, data);
    input.value = "";
    renderList(key, listId);
}

function renderList(key, listId) {
    const list = document.getElementById(listId);
    list.innerHTML = "";

    getData(key).forEach((item, index) => {
        const li = document.createElement("li");
        li.appendChild(document.createTextNode(item.text + " "));

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete";

        btn.onclick = function () {
            const data = getData(key);
            data.splice(index, 1);
            saveData(key, data);
            renderList(key, listId);
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function addTask() {
    addItem("taskInput", "tasks", "taskList");
}

function addShopping() {
    addItem("shopInput", "shopping", "shopList");
}

function saveNote() {
    addItem("noteInput", "notes", "notesList");
}

function calculate() {
    const input = document.getElementById("calcInput");
    const result = document.getElementById("calcResult");
    const expression = input.value.trim();

    const match = expression.match(
        /^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/
    );

    if (!match) {
        result.textContent = "Use: 25+30 or 20*5";
        return;
    }

    const a = Number(match[1]);
    const b = Number(match[3]);
    const op = match[2];

    if (op === "/" && b === 0) {
        result.textContent = "Cannot divide by zero";
        return;
    }

    let answer;

    if (op === "+") answer = a + b;
    if (op === "-") answer = a - b;
    if (op === "*") answer = a * b;
    if (op === "/") answer = a / b;

    result.textContent = "Result: " + answer;
}

function addReminder() {
    const title = document.getElementById("reminderText").value.trim();
    const time = document.getElementById("reminderTime").value;

    if (!title || !time) {
        alert("Enter reminder and time!");
        return;
    }

    const timestamp = new Date(time).getTime();

    if (timestamp <= Date.now()) {
        alert("Choose a future time!");
        return;
    }

    const data = getData("reminders");
    data.push({ text: title, time: timestamp });

    saveData("reminders", data);

    document.getElementById("reminderText").value = "";
    document.getElementById("reminderTime").value = "";

    renderReminders();
}

function renderReminders() {
    const list = document.getElementById("reminderList");
    list.innerHTML = "";

    getData("reminders").forEach((item, index) => {
        const li = document.createElement("li");

        li.textContent = item.text + " - " +
            new Date(item.time).toLocaleString();

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete";

        btn.onclick = function () {
            const data = getData("reminders");
            data.splice(index, 1);
            saveData("reminders", data);
            renderReminders();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function checkReminders() {
    const data = getData("reminders");
    const now = Date.now();

    const remaining = data.filter(item => {
        if (item.time <= now) {
            alert("Reminder: " + item.text);
            return false;
        }
        return true;
    });

    if (remaining.length !== data.length) {
        saveData("reminders", remaining);
        renderReminders();
    }
}

function init() {
    renderList("tasks", "taskList");
    renderList("shopping", "shopList");
    renderList("notes", "notesList");
    renderReminders();

    setInterval(checkReminders, 10000);
}

init();
