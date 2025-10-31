let startTime, updatedTime, difference, tInterval;
let running = false;
let display = document.getElementById('display');
let lapsList = document.getElementById('laps');

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((difference / (1000 * 60)) % 60);
  let seconds = Math.floor((difference / 1000) % 60);

  display.textContent = 
    `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(unit) {
  return unit < 10 ? "0" + unit : unit;
}

function startStop() {
  if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 1000);
    running = true;
  }
}

function pause() {
  clearInterval(tInterval);
  running = false;
}

function reset() {
  clearInterval(tInterval);
  display.textContent = "00:00:00";
  lapsList.innerHTML = "";
  difference = 0;
  running = false;
}

function lap() {
  if (running) {
    const lapTime = display.textContent;
    const li = document.createElement('li');
    li.textContent = `Lap: ${lapTime}`;
    lapsList.appendChild(li);
  }
}
