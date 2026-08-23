let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

let isRunning = false;

let lapNumber = 0;


/* Get HTML Elements */

const display = document.getElementById("display");

const statusText = document.getElementById("status");

const startBtn = document.getElementById("startBtn");

const pauseBtn = document.getElementById("pauseBtn");

const lapBtn = document.getElementById("lapBtn");

const resetBtn = document.getElementById("resetBtn");

const lapsContainer = document.getElementById("laps");

const lapCount = document.getElementById("lapCount");


/* Format Time */

function formatTime(time) {

    let milliseconds = Math.floor(
        (time % 1000) / 10
    );

    let totalSeconds = Math.floor(
        time / 1000
    );

    let seconds = totalSeconds % 60;

    let totalMinutes = Math.floor(
        totalSeconds / 60
    );

    let minutes = totalMinutes % 60;

    let hours = Math.floor(
        totalMinutes / 60
    );


    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");

    milliseconds = String(milliseconds).padStart(2, "0");


    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}


/* Update Display */

function updateDisplay() {

    elapsedTime =
        Date.now() - startTime;

    display.textContent =
        formatTime(elapsedTime);
}


/* Start Stopwatch */

function startStopwatch() {

    if (isRunning) {
        return;
    }


    startTime =
        Date.now() - elapsedTime;


    timerInterval = setInterval(
        updateDisplay,
        10
    );


    isRunning = true;

    statusText.textContent =
        "Running";
}


/* Pause Stopwatch */

function pauseStopwatch() {

    if (!isRunning) {
        return;
    }


    clearInterval(timerInterval);


    elapsedTime =
        Date.now() - startTime;


    display.textContent =
        formatTime(elapsedTime);


    isRunning = false;

    statusText.textContent =
        "Paused";
}


/* Reset Stopwatch */

function resetStopwatch() {

    clearInterval(timerInterval);


    startTime = 0;

    elapsedTime = 0;

    isRunning = false;

    lapNumber = 0;


    display.textContent =
        "00:00:00.00";


    statusText.textContent =
        "Ready";


    lapsContainer.innerHTML = `
        <p class="empty-message">
            No lap times recorded yet.
        </p>
    `;


    lapCount.textContent =
        "0 Laps";
}


/* Record Lap */

function recordLap() {

    if (!isRunning) {
        return;
    }


    lapNumber++;


    const lap = document.createElement("div");

    lap.className = "lap-item";


    lap.innerHTML = `
        <span class="lap-number">
            Lap ${lapNumber}
        </span>

        <span class="lap-time">
            ${formatTime(elapsedTime)}
        </span>
    `;


    const emptyMessage =
        lapsContainer.querySelector(".empty-message");


    if (emptyMessage) {
        emptyMessage.remove();
    }


    lapsContainer.prepend(lap);


    lapCount.textContent =
        `${lapNumber} ${lapNumber === 1 ? "Lap" : "Laps"
        }`;
}


/* Button Events */

startBtn.addEventListener(
    "click",
    startStopwatch
);


pauseBtn.addEventListener(
    "click",
    pauseStopwatch
);


lapBtn.addEventListener(
    "click",
    recordLap
);


resetBtn.addEventListener(
    "click",
    resetStopwatch
);