let cpuScore = 0;
let playerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * 3)];
}

function getPlayerChoice() {
  const validChoices = ["rock", "paper", "scissors"];
  const input = window
    .prompt(
      `Enter a choice between "Rock", "Paper", or "Scissors":\n(invalid input will automatically return as Rock)`,
    )
    .trim()
    .toLowerCase();

  if (!validChoices.includes(input)) {
    return "rock";
  }

  return input;
}

console.log(getPlayerChoice());
