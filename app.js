// Game Variables
const buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;

// DOM Elements
const levelTitle = document.getElementById("level-title");
const scoreDisplay = document.getElementById("score");
const startButton = document.getElementById("start-btn");
const buttons = document.querySelectorAll(".btn");

// Start Button Click Event
startButton.addEventListener("click", function() {
    if (!started) {
        // Start the game
        levelTitle.innerText = "Level " + level;
        startButton.style.display = "none";
        nextSequence();
        started = true;
    } else {
        // Reset the game
        startOver();
    }
});

// Button Click Events
buttons.forEach(btn => {
    btn.addEventListener("click", function() {
        if (!started) return;

        const userChosenColor = this.id;
        userClickedPattern.push(userChosenColor);

        animatePress(userChosenColor);
        checkAnswer(userClickedPattern.length - 1);
    });
});

// Check User Answer
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        // User answered correctly
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                nextSequence();
            }, 1000);
        }
    } else {
        // User answered wrong
        gameOver();
    }
}

// Generate Next Sequence
function nextSequence() {
    userClickedPattern = [];
    level++;
    
    levelTitle.innerText = "Level " + level;
    scoreDisplay.innerText = level - 1;

    const randomNumber = Math.floor(Math.random() * 4);
    const randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    const btn = document.getElementById(randomChosenColor);
    btn.classList.add("pressed");
    
    setTimeout(function() {
        btn.classList.remove("pressed");
    }, 200);
}

// Animate Button Press
function animatePress(currentColor) {
    const activeBtn = document.getElementById(currentColor);
    activeBtn.classList.add("pressed");
    
    setTimeout(function() {
        activeBtn.classList.remove("pressed");
    }, 100);
}

// Game Over Function
function gameOver() {
    levelTitle.innerText = "Game Over, Press Reset to Try Again";
    
    document.body.classList.add("game-over");
    
    setTimeout(function() {
        document.body.classList.remove("game-over");
    }, 200);

    startButton.style.display = "inline-block";
    startButton.innerText = "Reset Game";
    
    started = false;
    level = 0;
    gamePattern = [];
}

// Reset Game Function
function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
    
    startButton.innerText = "Start Game";
    nextSequence();
    started = true;
}