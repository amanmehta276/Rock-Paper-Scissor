let playerScore = 0;
let computerScore = 0;
let round = 1;
const totalRounds = 5;
let playerName="";

const choices = ["rock", "paper", "scissors"];
const resultText = document.getElementById("result");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundEl = document.getElementById("round");
const restartBtn = document.getElementById("restart-btn");

const winSound = new Audio("win.mp3");
const loseSound = new Audio("lose.mp3");
const drawSound = new Audio("draw.mp3");

function playGame(playerChoice) {
    if (round > totalRounds) return;
    
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    let result;
    if (playerChoice === computerChoice) {
        result = "It's a draw!";
        drawSound.play();
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        result = `You win! ${playerChoice} beats ${computerChoice}`;
        winSound.play();
    } else {
        computerScore++;
        result = `You lose! ${computerChoice} beats ${playerChoice}`;
        loseSound.play();
    }

    resultText.textContent = result;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    roundEl.textContent = round;

    round++;

    if (round > totalRounds) {
        setTimeout(showFinalResult, 1000);
    }
}

function showFinalResult() {
    if (playerScore > computerScore) {
        resultText.textContent = `🤩Congratulations! ${playerName}, You won the game!`;
    } else if (computerScore > playerScore) {
        resultText.textContent = `😎Game Over! ${playerName},The computer won!`;
    } else {
        resultText.textContent = "It's a tie!";
    }
    restartBtn.style.display = "block";
}

function restartGame() {
    playerScore = 0;
    computerScore = 0;
    round = 1;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    roundEl.textContent = round;
    resultText.textContent = "Choose your move!";
    resultText.textContent=`Good luck ${playerName} ! `;
    restartBtn.style.display = "none";
}

function startGame(){
    const inputName=document.getElementById("player-name").value;

    if(inputName==""){
        alert("Please enter your name before starting!");
        return
    }

    playerName=inputName;

    document.querySelector(".name-container").style.display="none";
    document.querySelector(".game-container").style.display="block";

    document.querySelector(".player").childNodes[0].nodeValue=playerName +":";

    restartGame()
}
