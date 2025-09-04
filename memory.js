let icons = ["🍎","🍌","🍓","🍇","🍉","🥕","🥦","🍔","🍕","🍩","🎵","🎮"];
let moves = 0, time = 0, timer, flippedCards = [], matchedPairs = 0;
let totalPairs = 0;

// Level configurations
const levels = {
  easy: { rows: 2, cols: 3 },
  medium: { rows: 3, cols: 4 },
  hard: { rows: 4, cols: 4 },
  expert: { rows: 4, cols: 6 }
};

function startGame() {
  clearInterval(timer);
  moves = 0;
  time = 0;
  matchedPairs = 0;
  flippedCards = [];
  document.getElementById("stats").textContent = "Moves: 0 | Time: 0s";
  document.getElementById("win-message").classList.add("hidden");

  let level = document.getElementById("level").value;
  let { rows, cols } = levels[level];
  totalPairs = (rows * cols) / 2;

  let gameIcons = [...icons].sort(() => 0.5 - Math.random()).slice(0, totalPairs);
  gameIcons = [...gameIcons, ...gameIcons].sort(() => 0.5 - Math.random());

  let board = document.getElementById("game-board");
  board.style.gridTemplateColumns = `repeat(${cols}, 100px)`;
  board.innerHTML = "";

  gameIcons.forEach(icon => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="front">❓</div>
      <div class="back">${icon}</div>
    `;
    card.addEventListener("click", () => flipCard(card, icon));
    board.appendChild(card);
  });

  timer = setInterval(() => {
    time++;
    document.getElementById("stats").textContent = `Moves: ${moves} | Time: ${time}s`;
  }, 1000);
}

function flipCard(card, icon) {
  if (flippedCards.length === 2 || card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  flippedCards.push({ card, icon });

  if (flippedCards.length === 2) {
    moves++;
    document.getElementById("stats").textContent = `Moves: ${moves} | Time: ${time}s`;

    if (flippedCards[0].icon === flippedCards[1].icon) {
      matchedPairs++;
      flippedCards = [];
      if (matchedPairs === totalPairs) {
        setTimeout(() => winGame(), 500);
      }
    } else {
      setTimeout(() => {
        flippedCards.forEach(c => c.card.classList.remove("flipped"));
        flippedCards = [];
      }, 800);
    }
  }
}

function winGame() {
  clearInterval(timer);
  document.getElementById("final-moves").textContent = moves;
  document.getElementById("final-time").textContent = time;
  document.getElementById("win-message").classList.remove("hidden");
}

startGame();
