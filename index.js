const DURATIONS = {
  work: 25 * 60 * 1000,
  shortBreak: 5 * 60 * 1000,
  longBreak: 15 * 60 * 1000,
};

const AUTO_SWITCH_DELAY = 3000;

const phaseEl = document.getElementById("phase");
const timerEl = document.getElementById("timer");
const sessionsEl = document.getElementById("sessions");
const messageEl = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");

let isRunning  = false;
let  isPaused = false;
let end = null;
let timeInterval = null;
let phase = "work";
let remainingTime = DURATIONS.work;
let sessions = 0;

console.log('working')

  function startTimer() {
    console.log('working')
    if(isRunning) {
    return;
  }
    isRunning = true;
  isPaused = false;
  let startTime = Date.now();
  end = startTime + remainingTime;

  timeInterval = setInterval(()=> {
  remainingTime = end - Date.now();
    if(remainingTime <= 0) {
      clearInterval(timeInterval);
      timeInterval = 0;
      isRunning = false;
      timeInterval = 0;
      nextPhase();
      return;
    }
if(remainingTime <= 10000) {
console.log("warning");
} render()},
250);
console.log("start");
  }

function pauseTimer() {
  if(!isRunning) {
    return;
  }
  clearInterval(timeInterval);
  remainingTime = end - Date.now();
  isRunning = false;
  isPaused = true;
  console.log("paused");
};

function resumeTimer() {
if(isRunning) {
  return;
}
console.log("resumed");
startTimer();
}

function resetTimer() {
clearInterval(timeInterval);
sessions = 0;
phase = "work";
remainingTime = DURATIONS.work;
isRunning = false;
isPaused = false;
  render();
}

function nextPhase() {
  if(phase === "work") {
  sessions++;
  };
  if(sessions % 4 === 0) {
      phase = "longBreak";
   remainingTime = DURATIONS.longBreak;
   console.log("long break");
  }
  else if (phase === "work"){
    phase = "shortBreak";
    remainingTime = DURATIONS.shortBreak;
    console.log("short brake");
  }
  else {
    phase = "work";
    remainingTime = DURATIONS.work;
    console.log("work");
  }

  setTimeout(()=>{startTimer()},AUTO_SWITCH_DELAY);
}
function render() {
  phaseEl.textContent = phase;
  timerEl.textContent = totalTime(remainingTime);
sessionsEl.textContent = sessions;
}

function totalTime(ms) {
  let total = Math.floor(ms / 1000);
  let minutes = Math.floor(total / 60)

  if(minutes < 10) {
    minutes = "0" + minutes;
  }

  let second = total % 60;
  if(second < 10) {
    second = "0" + second;
  }
return `${minutes}:${second}`;
}

startBtn.addEventListener("click", () => {
  console.log('wlorng')
  if (!isRunning && !isPaused) {
    startTimer();
  }
});
pauseBtn.addEventListener("click", pauseTimer);
resumeBtn.addEventListener("click", resumeTimer);
resetBtn.addEventListener("click", resetTimer);
render();
