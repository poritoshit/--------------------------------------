let totalSeconds = 10;
let timeLeft = 10;
let timerRunning = false;
let countdown;
let history = [];

const timerElement = document.getElementById("timer");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const darkModeBtn = document.getElementById("darkModeBtn");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const progress = document.getElementById("progress");
const alarmSound = document.getElementById("alarmSound");
const historyList = document.getElementById("history");

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

function updateTimer() {
  timerElement.textContent = formatTime(timeLeft);
  progress.style.width = `${((totalSeconds - timeLeft)/totalSeconds)*100}%`;
}

function startTimer() {
  if(!timerRunning){
    const inputMinutes = parseInt(minutesInput.value) || 0;
    const inputSeconds = parseInt(secondsInput.value) || 0;
    if(!countdown){
      totalSeconds = inputMinutes*60 + inputSeconds || totalSeconds;
      timeLeft = totalSeconds;
      updateTimer();
    }
    timerRunning = true;
    startStopBtn.textContent = "Stop";

    countdown = setInterval(()=>{
      if(timeLeft > 0){
        timeLeft--;
        updateTimer();
      } else {
        clearInterval(countdown);
        timerRunning = false;
        startStopBtn.textContent = "Start";
        alarmSound.play();
        alert("Time is up!");
        addToHistory(totalSeconds);
      }
    },1000);
  } else {
    clearInterval(countdown);
    timerRunning = false;
    startStopBtn.textContent = "Start";
  }
}

function resetTimer() {
  clearInterval(countdown);
  timeLeft = totalSeconds;
  timerRunning = false;
  countdown = null;
  updateTimer();
  startStopBtn.textContent = "Start";
}

function addToHistory(seconds){
  const li = document.createElement("li");
  li.textContent = `Timer finished: ${formatTime(seconds)} at ${new Date().toLocaleTimeString()}`;
  historyList.prepend(li);
}

startStopBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);
darkModeBtn.addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
});

updateTimer();
