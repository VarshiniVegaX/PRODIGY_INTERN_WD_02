let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

function formatTime(ms) {
  const totalMilliseconds = ms % 1000;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  document.getElementById("time").textContent =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  document.getElementById("milliseconds").textContent =
    String(totalMilliseconds).padStart(3, "0");
}

function startStopwatch() {
  if (running) return;

  running = true;
  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    formatTime(elapsedTime);
  }, 10);
}

function pauseStopwatch() {
  running = false;
  clearInterval(timerInterval);
}

function resetStopwatch() {
  running = false;
  clearInterval(timerInterval);
  elapsedTime = 0;
  lapCounter = 1;

  formatTime(0);

  const lapList = document.getElementById("lapList");
  lapList.innerHTML = "No laps recorded";
  lapList.className = "empty";
}

function recordLap() {
  if (!running || elapsedTime === 0) return;

  const lapList = document.getElementById("lapList");

  if (lapCounter === 1) {
    lapList.innerHTML = "";
    lapList.className = "";
  }

  const ms = elapsedTime % 1000;
  const sec = Math.floor(elapsedTime / 1000) % 60;
  const min = Math.floor(elapsedTime / 60000) % 60;
  const hr = Math.floor(elapsedTime / 3600000);

  const formatted =
    `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;

  const lap = document.createElement("div");
  lap.className = "lap-item";
  lap.innerHTML = `<span>Lap ${lapCounter}</span><span>${formatted}</span>`;

  lapList.prepend(lap);
  lapCounter++;
}

formatTime(0);