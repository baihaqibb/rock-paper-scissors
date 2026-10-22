const playerScoreDisplay = document.querySelector("#player");
const cpuScoreDisplay = document.querySelector("#cpu");

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

const resultDisplay = document.querySelector(".result-display");

let rounds = 0;
let playerScore = 0;
let cpuScore = 0;

rockBtn.addEventListener("click", () => {
  handleGame("rock");
});

paperBtn.addEventListener("click", () => {
  handleGame("paper");
});

scissorsBtn.addEventListener("click", () => {
  handleGame("scissors");
});

function playRound(player, computer) {
  player = player.trim().toLowerCase();

  if (!player) {
    resultDisplay.textContent = "INVALID INPUT";
  } else if (player === "rock") {
    if (computer === "rock") {
      resultDisplay.textContent = `DRAW: both players choose ${player}`;
    } else if (computer === "paper") {
      resultDisplay.textContent = `LOSE: ${computer} beats ${player}`;
      cpuScore++;
    } else if (computer === "scissors") {
      resultDisplay.textContent = `WIN: ${player} beats ${computer}`;
      playerScore++;
    }
  } else if (player === "paper") {
    if (computer === "rock") {
      resultDisplay.textContent = `WIN: ${player} beats ${computer}`;
      playerScore++;
    } else if (computer === "paper") {
      resultDisplay.textContent = `DRAW: both players choose ${player}`;
    } else if (computer === "scissors") {
      resultDisplay.textContent = `LOSE: ${computer} beats ${player}`;
      cpuScore++;
    }
  } else if (player === "scissors") {
    if (computer === "rock") {
      resultDisplay.textContent = `LOSE: ${computer} beats ${player}`;
      cpuScore++;
    } else if (computer === "paper") {
      resultDisplay.textContent = `WIN: ${player} beats ${computer}`;
      playerScore++;
    } else if (computer === "scissors") {
      resultDisplay.textContent = `DRAW: both players choose ${player}`;
    }
  }
  rounds++;

  playerScoreDisplay.textContent = playerScore;
  cpuScoreDisplay.textContent = cpuScore;
}

function handleGame(player) {
  playRound(player, getComputerChoice());

  if (rounds === 5) {
    if (playerScore > cpuScore) {
      window.alert("YOU WIN, CONGRATS\nyou can continue playing.");
    } else if (playerScore < cpuScore) {
      window.alert("you lose lol loser\nyou can continue playing.");
    } else {
      window.alert("draw. booring\nyou can continue playing.");
    }
  }
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * 3)];
}
