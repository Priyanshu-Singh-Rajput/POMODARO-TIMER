// --- 1. DOM Element Selection ---
const mainContainer = document.querySelector('main');
const timerClock = document.getElementById('timer-clock');
const timerState = document.getElementById('timer-state');
const progressBar = document.getElementById('progress-bar');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const settingButtons = document.querySelectorAll('#setting button');
const settingSpans = document.querySelectorAll('#setting span');
const historyUl = document.querySelector('#session ul');
const alarmSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');


let focusDuration = 25; 
let breakDuration = 5;  
let timeLeft = focusDuration * 60; 
let timerInterval = null;
let isFocusMode = true; 
let totalTime = focusDuration * 60; 

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    timerClock.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const progressPercentage = ((totalTime - timeLeft) / totalTime) * 100;
    progressBar.style.width = `${progressPercentage}%`;
}

function startTimer() {
    if (timerInterval) return; 
    mainContainer.style.backgroundColor = "#d5f5e3"; 
    
    timerState.style.backgroundColor = "#2ecc71"; 
    progressBar.style.backgroundColor = "#2ecc71";

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            handleCycleEnd();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    
    // Change main box to a soft yellow/orange when paused
    mainContainer.style.backgroundColor = "#fdebd0"; 
}

function resetTimer() {
    pauseTimer();
    isFocusMode = true;
    timeLeft = focusDuration * 60;
    totalTime = focusDuration * 60;
    
    // Reset main box back to your original CSS color
    mainContainer.style.backgroundColor = "rgb(242, 191, 153)"; 
    
    timerState.textContent = "Focus Time";
    timerState.style.backgroundColor = "#f76c5e"; 
    progressBar.style.backgroundColor = "#ff6b35"; 
    
    updateDisplay();
}

function handleCycleEnd() {
    alarmSound.play(); 
    pauseTimer();
    
    if (isFocusMode) {
        saveSessionToHistory();
        isFocusMode = false;
        timeLeft = breakDuration * 60;
        totalTime = breakDuration * 60;
        timerState.textContent = "Break Time";
        timerState.style.backgroundColor = "#2ecc71"; 
    } else {
        isFocusMode = true;
        timeLeft = focusDuration * 60;
        totalTime = focusDuration * 60;
        timerState.textContent = "Focus Time";
        timerState.style.backgroundColor = "#f76c5e"; 
    }
    
    updateDisplay();
    startTimer(); 
}

function saveSessionToHistory() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const sessionText = `${focusDuration}:00 focus at ${timeString}`; 
    
    let history = JSON.parse(localStorage.getItem('pomodoroHistory')) || [];
    history.push(sessionText);
    localStorage.setItem('pomodoroHistory', JSON.stringify(history));
    
    renderHistory();
}

function loadHistory() {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('pomodoroDate');
    
    if (savedDate !== today) {
        localStorage.removeItem('pomodoroHistory');
        localStorage.setItem('pomodoroDate', today);
    }
    
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('pomodoroHistory')) || [];
    historyUl.innerHTML = ''; 
    
    history.forEach(session => {
        const li = document.createElement('li');
        li.textContent = session;
        historyUl.appendChild(li);
    });
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

settingButtons[0].addEventListener('click', () => adjustSettings('focus', -5));
settingButtons[1].addEventListener('click', () => adjustSettings('focus', 5));
settingButtons[2].addEventListener('click', () => adjustSettings('break', -1));
settingButtons[3].addEventListener('click', () => adjustSettings('break', 1));

function adjustSettings(type, amount) {
    if (type === 'focus') {
        focusDuration = Math.max(1, focusDuration + amount); 
        settingSpans[0].textContent = `${focusDuration} min`;
        if (isFocusMode && !timerInterval) {
            timeLeft = focusDuration * 60;
            totalTime = focusDuration * 60;
            updateDisplay();
        }
    } else {
        breakDuration = Math.max(1, breakDuration + amount);
        settingSpans[1].textContent = `${breakDuration} min`;
        if (!isFocusMode && !timerInterval) {
            timeLeft = breakDuration * 60;
            totalTime = breakDuration * 60;
            updateDisplay();
        }
    }
}

loadHistory();
updateDisplay();