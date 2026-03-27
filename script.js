// Define the 8 Limbs stages and times (in seconds)
const sequence = [
    { title: "1. Yama & Niyama", desc: "Intention & Alignment", duration: 120 }, // 2 mins
    { title: "2. Asana", desc: "Physical Preparation", duration: 600 },        // 10 mins
    { title: "3. Pranayama", desc: "Breath Control & Expansion", duration: 600 }, // 10 mins
    { title: "4. Pratyahara & Dharana", desc: "Withdrawal & Concentration", duration: 240 }, // 4 mins
    { title: "5. Dhyana & Samadhi", desc: "Meditation & Pure Awareness", duration: 240 }  // 4 mins
];

let currentStage = 0;
let timeLeft = sequence[currentStage].duration;
let timerId = null;
let isRunning = false;

// UI Elements
const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const stageTitle = document.getElementById('stage-title');
const stageDesc = document.getElementById('stage-desc');

// Function to generate a calming singing bowl sound
function playChime() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(432, audioCtx.currentTime); // 432Hz (Calming frequency)
    
    // Fade the sound in and out smoothly
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.8, audioCtx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 4);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 4);
}

function updateUI() {
    // Update Timer Display
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Update Text
    stageTitle.textContent = sequence[currentStage].title;
    stageDesc.textContent = sequence[currentStage].desc;

    // Update Progress Tracker Highlights
    for (let i = 0; i < sequence.length; i++) {
        const listItem = document.getElementById(`list-${i}`);
        if (i === currentStage) {
            listItem.classList.add('active-stage');
        } else {
            listItem.classList.remove('active-stage');
        }
    }
}

function nextStage() {
    playChime();
    currentStage++;
    
    if (currentStage >= sequence.length) {
        // Practice is completely finished
        clearInterval(timerId);
        isRunning = false;
        startBtn.textContent = 'Start';
        stageTitle.textContent = "Practice Complete";
        stageDesc.textContent = "Namaste.";
        timeDisplay.textContent = "00:00";
    } else {
        // Move to the next stage
        timeLeft = sequence[currentStage].duration;
        updateUI();
    }
}

function toggleTimer() {
    // Browsers require audio context to be started by a user click, so we initialize it here
    if(timeLeft === sequence[0].duration && currentStage === 0 && !isRunning) {
        playChime(); // Optional: small chime to start the practice
    }

    if (isRunning) {
        clearInterval(timerId);
        startBtn.textContent = 'Resume';
        isRunning = false;
    } else {
        timerId = setInterval(() => {
            timeLeft--;
            updateUI();
            
            if (timeLeft <= 0) {
                nextStage();
            }
        }, 1000);
        startBtn.textContent = 'Pause';
        isRunning = true;
    }
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    currentStage = 0;
    timeLeft = sequence[0].duration;
    startBtn.textContent = 'Start';
    updateUI();
}

startBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial setup
updateUI();
