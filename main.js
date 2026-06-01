function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const rNum = Math.floor(Math.random() * (i + 1));
    [array[i], array[rNum]] = [array[rNum], array[i]];
  }
}

function createCard(value) {
  const card = document.createElement("div");
  card.classList.add("memory-card");
  card.textContent = value;
  card.addEventListener("click", flipCard);
  return card;
}

function flipCard() {
  this.classList.toggle("flipped");
  checkMatch();
}

function checkMatch() {
  const flippedCards = document.querySelectorAll(".flipped");

  if (flippedCards.length === 2) {
    const [card1, card2] = flippedCards;

    if (card1.textContent === card2.textContent) {
      setTimeout(() => {
        card1.classList.add("matched");
        card2.classList.add("matched");
        card1.classList.remove("flipped");
        card2.classList.remove("flipped");

        checkWin();
      }, 500);
    } else {
      setTimeout(() => {
        card1.classList.remove("flipped");
        card2.classList.remove("flipped");
      }, 500);
    }
  }
}

function checkWin() {
  const matchedCards = document.querySelectorAll(".matched");
  if (matchedCards.length === 8) {
    setTimeout(() => {
      matchedCards.className = "";
      initGame();
      alert("Congratulations! You won!");
    }, 500);
  }
}

function initGame() {
  const arr = [1, 2, 3, 4, 1, 2, 3, 4];
  shuffleArray(arr);

  const memoryGame = document.getElementById("root");
  memoryGame.textContent = "";
  arr.forEach((elem) => {
    memoryGame.appendChild(createCard(elem));
  });
}

window.addEventListener("DOMContentLoaded", initGame);
