let timerSec = 300, timerInt = null;
let chronoSec = 0, chronoInt = null, lapCount = 0;
const alarm = document.getElementById('alarm-sound');

function switchMode(mode) {
    document.getElementById('timer-section').style.display = (mode === 'timer' ? 'block' : 'none');
    document.getElementById('chrono-section').style.display = (mode === 'chrono' ? 'block' : 'none');
    
    const tBtn = document.getElementById('nav-timer');
    const cBtn = document.getElementById('nav-chrono');
    
    tBtn.classList.toggle('active', mode === 'timer');
    cBtn.classList.toggle('active', mode === 'chrono');

    // Mise à jour visuelle des icônes
    tBtn.querySelector('img').src = mode === 'timer' ? 
        "https://img.icons8.com/ios-filled/50/00ff88/hourglass-sand-top.png" : 
        "https://img.icons8.com/ios-filled/50/ffffff/hourglass-sand-top.png";
    
    cBtn.querySelector('img').src = mode === 'chrono' ? 
        "https://img.icons8.com/ios-filled/50/00ff88/stopwatch.png" : 
        "https://img.icons8.com/ios-filled/50/ffffff/stopwatch.png";
}

// --- LOGIQUE MINUTEUR ---
function updateTimer() {
    let h = Math.floor(timerSec / 3600), m = Math.floor((timerSec % 3600) / 60), s = timerSec % 60;
    document.getElementById('timer-display').innerText = 
        `${h.toString().padStart(2,'0')} : ${m.toString().padStart(2,'0')} : ${s.toString().padStart(2,'0')}`;
}

function adjustTimer(s) { if(!timerInt) { timerSec = Math.max(0, timerSec + s); updateTimer(); } }

function toggleTimer() {
    const b = document.getElementById('timer-start');
    if(timerInt) {
        clearInterval(timerInt); timerInt = null;
        b.innerText = "Reprendre"; b.style.background = "#ff9f0a";
    } else {
        if(timerSec <= 0) return;
        b.innerText = "Pause"; b.style.background = "#ff453a";
        timerInt = setInterval(() => {
            timerSec--; updateTimer();
            if(timerSec <= 0) {
                clearInterval(timerInt); timerInt = null;
                alarm.play();
                document.getElementById('timer-display').style.color = "#ff453a";
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerInt); timerInt = null;
    timerSec = 300;
    alarm.pause(); alarm.currentTime = 0;
    const b = document.getElementById('timer-start');
    b.innerText = "Démarrer"; b.style.background = "#00ff88";
    document.getElementById('timer-display').style.color = "#00ff88";
    updateTimer();
}

// --- LOGIQUE CHRONOMÈTRE ---
function updateChrono() {
    let h = Math.floor(chronoSec / 3600), m = Math.floor((chronoSec % 3600) / 60), s = chronoSec % 60;
    document.getElementById('chrono-display').innerText = 
        `${h.toString().padStart(2,'0')} : ${m.toString().padStart(2,'0')} : ${s.toString().padStart(2,'0')}`;
}

function toggleChrono() {
    const b = document.getElementById('chrono-start');
    if(chronoInt) {
        clearInterval(chronoInt); chronoInt = null;
        b.innerText = "Reprendre"; b.style.background = "#ff9f0a";
    } else {
        b.innerText = "Pause"; b.style.background = "#ff453a";
        chronoInt = setInterval(() => { chronoSec++; updateChrono(); }, 1000);
    }
}

// ... garde le début de ton script ...

function recordLap() {
    if(chronoSec === 0) return;
    
    const lapsArea = document.querySelector('.laps-area');
    lapsArea.style.display = 'block'; // On affiche le cadre
    
    lapCount++;
    const li = document.createElement('li');
    li.innerHTML = `<span style="color:#00ff88">Tour ${lapCount}</span> <span>${document.getElementById('chrono-display').innerText}</span>`;
    document.getElementById('laps-list').prepend(li);
}

function resetChrono() {
    clearInterval(chronoInt); 
    chronoInt = null;
    chronoSec = 0; 
    lapCount = 0;
    
    // Vide la liste et CACHE à nouveau le cadre noir
    document.getElementById('laps-list').innerHTML = "";
    document.querySelector('.laps-area').style.display = 'none';
    
    const b = document.getElementById('chrono-start');
    b.innerText = "Démarrer"; 
    b.style.background = "#00ff88";
    updateChrono();
}

// ... reste du script identique ...

// Initialisation
updateTimer();
updateChrono();

// Sécurité : s'assure que le cadre est caché au démarrage/rafraîchissement
window.onload = function() {
    const lapsArea = document.querySelector('.laps-area');
    const lapsList = document.getElementById('laps-list');
    
    // Si la liste est vide, on cache le cadre
    if (lapsList.children.length === 0) {
        lapsArea.style.display = 'none';
    }
};