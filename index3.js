let startTime = 0;
let elapsed = 0;
let interval = null;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStop");
const lapList = document.getElementById("lapList");

function formatTime(ms) {
    let hours = Math.floor(ms / 3600000);
    let minutes = Math.floor((ms % 3600000) / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let centisec = Math.floor((ms % 1000) / 10);

    return (
        (hours < 10 ? "0" + hours : hours) + ":" +
        (minutes < 10 ? "0" + minutes : minutes) + ":" +
        (seconds < 10 ? "0" + seconds : seconds) + "." +
        (centisec < 10 ? "0" + centisec : centisec)
    );
}

function startStop() {
    if (!running) {
        startTime = Date.now() - elapsed;
        interval = setInterval(() => {
            elapsed = Date.now() - startTime;
            display.textContent = formatTime(elapsed);
        }, 10);

        startStopBtn.textContent = "Stop";
        startStopBtn.style.background = "#ff0066";
        startStopBtn.style.color = "white";

        running = true;
    } else {
        clearInterval(interval);
        startStopBtn.textContent = "Start";
        startStopBtn.style.background = "cyan";
        startStopBtn.style.color = "black";

        running = false;
    }
}

function reset() {
    clearInterval(interval);
    elapsed = 0;
    display.textContent = "00:00:00.00";
    startStopBtn.textContent = "Start";
    running = false;
    lapList.innerHTML = "";
    lapCounter = 1;
}

function lap() {
    if (!running) return;

    const li = document.createElement("li");
    li.textContent = `Lap ${lapCounter++}:  ${formatTime(elapsed)}`;
    lapList.appendChild(li);
}

document.getElementById("startStop").addEventListener("click", startStop);
document.getElementById("reset").addEventListener("click", reset);
document.getElementById("lap").addEventListener("click", lap);
