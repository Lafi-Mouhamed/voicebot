let countdown;
let totalSeconds = 0;
let isPaused = false;

function startTimer() {
    // Get user input
    let hours = parseInt(document.getElementById("hours").value) || 0;
    let minutes = parseInt(document.getElementById("minutes").value) || 0;
    let seconds = parseInt(document.getElementById("seconds").value) || 0;

    // Validate input
    if (hours > 24 || hours < 0 || minutes >= 60 || minutes < 0 || seconds >= 60 || seconds < 0) {
        alert("Invalid time! Hours (0-24), Minutes (0-59), Seconds (0-59)");
        return;
    }

    totalSeconds = hours * 3600 + minutes * 60 + seconds;

    if (totalSeconds <= 0) {
        alert("Please enter a valid time!");
        return;
    }

    if (countdown) clearInterval(countdown); // Stop any previous countdown
    countdown = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (totalSeconds > 0 && !isPaused) {
        totalSeconds--;
        displayTime();
    } else {
        clearInterval(countdown);
        alert("Time's up!");
    }
}

function pauseTimer() {
    isPaused = !isPaused;
}

function resetTimer() {
    clearInterval(countdown);
    isPaused = false;
    totalSeconds = 0;
    document.getElementById("countdown").textContent = "00:00:00";
    document.getElementById("hours").value = "";
    document.getElementById("minutes").value = "";
    document.getElementById("seconds").value = "";
}

function displayTime() {
    let h = Math.floor(totalSeconds / 3600);
    let m = Math.floor((totalSeconds % 3600) / 60);
    let s = totalSeconds % 60;
    document.getElementById("countdown").textContent = 
        `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
