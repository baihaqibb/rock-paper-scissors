const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

let playerScore = 0;
let cpuScore = 0;

rockBtn.addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});

scissorsBtn.addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});

// function playGame() {
//   let cpuScore = 0;
//   let playerScore = 0;

//   for (i = 0; i < 5; i++) {
//     const player = getPlayerChoice();
//     const computer = getComputerChoice();

//     playRound(player, computer);
//   }

//   return `FINAL SCORES:\nPLAYER: ${playerScore}\nCOMPUTER: ${cpuScore}`;
// }

function playRound(player, computer) {
  player = player.trim().toLowerCase();

  if (!player) {
    console.log("INVALID INPUT");
  } else if (player === "rock") {
    if (computer === "rock") {
      console.log(`DRAW: both players choose ${player}`);
    } else if (computer === "paper") {
      console.log(`LOSE: ${computer} beats ${player}`);
      cpuScore++;
    } else if (computer === "scissors") {
      console.log(`WIN: ${player} beats ${computer}`);
      playerScore++;
    }
  } else if (player === "paper") {
    if (computer === "rock") {
      console.log(`WIN: ${player} beats ${computer}`);
      playerScore++;
    } else if (computer === "paper") {
      console.log(`DRAW: both players choose ${player}`);
    } else if (computer === "scissors") {
      console.log(`LOSE: ${computer} beats ${player}`);
      cpuScore++;
    }
  } else if (player === "scissors") {
    if (computer === "rock") {
      console.log(`LOSE: ${computer} beats ${player}`);
      cpuScore++;
    } else if (computer === "paper") {
      console.log(`WIN: ${player} beats ${computer}`);
      playerScore++;
    } else if (computer === "scissors") {
      console.log(`DRAW: both players choose ${player}`);
    }
  }
}

function getPlayerChoice() {
  const validChoices = ["rock", "paper", "scissors"];
  const input = window.prompt(
    `Enter a choice between "Rock", "Paper", or "Scissors"`,
  );

  if (!validChoices.includes(input)) {
    return null;
  }

  return input;
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * 3)];
}
