// ===== DOM Elements =====
const timerDisplay = document.querySelector('.timer');
const btnStart = document.querySelector('.btn-start');
const btnPause = document.querySelector('.btn-pause');
const btnReset = document.querySelector('.btn-reset');

const taskInput = document.querySelector('.task-input');
const addBtn = document.querySelector('.add');
const taskList = document.querySelector('.task-list');
const addedCount = document.querySelector('.added-count');
const completedCount = document.querySelector('.completed-count');

// ===== Focus Timer =====
const FOCUS_TIME = 25 * 60; // 25 minutes in seconds
let timeLeft = FOCUS_TIME;
let timerId = null;
let isRunning = false;

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    btnStart.disabled = true;
    btnPause.disabled = false;

    timerId = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerId);
            isRunning = false;
            btnStart.disabled = false;
            btnPause.disabled = true;
            timeLeft = 0;
            updateTimerDisplay();
            alert('Focus session complete! Take a break.');
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timerId);
    isRunning = false;
    btnStart.disabled = false;
    btnPause.disabled = true;
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    timeLeft = FOCUS_TIME;
    updateTimerDisplay();
    btnStart.disabled = false;
    btnPause.disabled = true;
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);

// Initial timer state
btnPause.disabled = true;
updateTimerDisplay();

// ===== Task Manager =====
let tasks = [];

function updateStatus() {
    addedCount.textContent = tasks.length;
    completedCount.textContent = tasks.filter((t) => t.completed).length;
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) {
            span.classList.add('inactive-task');
        }

        span.style.cursor = 'pointer';
        span.addEventListener('click', () => toggleTask(index));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    updateStatus();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    taskInput.value = '';
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initial render
renderTasks();
