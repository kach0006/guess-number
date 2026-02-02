const startButton = document.getElementById("startGame");
const activeGame = document.getElementById("activeGame");

const computerChat = document.getElementById("computerChat");
const lowGuess = document.getElementById("lowGuess");
const highGuess = document.getElementById("highGuess");
const correctGuess = document.getElementById("correctGuess");

let min;
let max;
let computerGuess;
let computerGuessText;
let firstGuess = true;
let attempts = 0;

function typeText(element, text, speed = 50) {
  element.textContent = "";
  let i = 0;

  const interval = setInterval(() => {
    element.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
    }
  }, speed);
}

function startGame() {
  min = 1;
  max = 100;
  firstGuess = true;
  attempts = 0;

  lowGuess.classList.remove("inactive");
  highGuess.classList.remove("inactive");
  correctGuess.classList.remove("inactive");
  startButton.classList.remove("highlight");

  makeGuess();
}

function makeGuess() {
  attempts++;

  if (firstGuess) {
    computerGuess = Math.floor(Math.random() * (max - min + 1)) + min;
    computerGuessText = "My first guess is " + computerGuess;
    firstGuess = false;
  } else {
    computerGuess = Math.floor((min + max) / 2);
    computerGuessText = "Is it " + computerGuess + "?";
  }

  typeText(computerChat, computerGuessText, 50);
}

startButton.addEventListener("click", function () {
  if (!activeGame.classList.contains("active")) {
    activeGame.classList.add("active");
  } else {
    activeGame.classList.remove("active");
  }

  setTimeout(() => {
    activeGame.classList.add("active");
  }, 500);

  startButton.textContent = "Restart the game";
  console.log("New game started!");
  startGame();
});

lowGuess.addEventListener("click", function () {
  min = computerGuess + 1;
  makeGuess();
});

highGuess.addEventListener("click", function () {
  max = computerGuess - 1;
  makeGuess();
});

correctGuess.addEventListener("click", function () {
  typeText(
    computerChat,
    `Yay, I guessed it!!! It took me ${attempts} attempt${attempts > 1 ? "s" : ""}.`,
    50,
  );
  lowGuess.classList.add("inactive");
  highGuess.classList.add("inactive");
  correctGuess.classList.add("inactive");
  startButton.classList.add("highlight");
});
