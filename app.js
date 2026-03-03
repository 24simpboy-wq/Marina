// Level-Up System
let level = 1;
let xp = 0;

const levelUpButton = document.querySelector(".level-up-btn");
const levelDisplay = document.getElementById("level");
const xpDisplay = document.getElementById("xp");

levelUpButton.addEventListener("click", () => {
    xp += 10;
    if (xp >= 100) {
        level++;
        xp = 0;
        alert("Level Up! Congrats, Marina and Ivan! 🎮");
    }
    levelDisplay.textContent = level;
    xpDisplay.textContent = xp;
});

// Countdown Timer
const countdownTimer = document.getElementById("countdown-timer");
const meetingDate = new Date("2026-12-31").getTime();

setInterval(function() {
    const now = new Date().getTime();
    const distance = meetingDate - now;
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    countdownTimer.textContent = days;
}, 1000);

// Press Me Button (Love Messages)
const pressMeButton = document.querySelector(".press-me");

pressMeButton.addEventListener("click", () => {
    alert("I miss you too, Marina! ❤️");
});

// Future Planner (Add Dream Goals)
const addGoalButton = document.querySelector(".add-goal");
addGoalButton.addEventListener("click", () => {
    const goal = prompt("What's our next dream goal, Marina? (e.g., Travel to Japan)");
    if (goal) {
        const goalList = document.createElement("p");
        goalList.textContent = `- ${goal}`;
        document.querySelector(".dream-goals").appendChild(goalList);
    }
});

// Secret Bunny Room (Unlock Surprise)
const unlockBunnyButton = document.querySelector(".unlock-bunny-room");
const hiddenBunnyGift = document.querySelector(".hidden-bunny-gift");

unlockBunnyButton.addEventListener("click", () => {
    hiddenBunnyGift.style.display = "block";
    alert("You unlocked a bunny surprise for Marina! 🐰");
});

// Secret Cat Room (Unlock Surprise)
const unlockCatButton = document.querySelector(".unlock-cat-room");
const hiddenCatGift = document.querySelector(".hidden-cat-gift");

unlockCatButton.addEventListener("click", () => {
    hiddenCatGift.style.display = "block";
    alert("You unlocked a cat surprise for Marina! 🐱");
});

