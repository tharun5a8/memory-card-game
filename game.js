const icons = ["🍎","🍌","🍇","🍉","🍒","🍓","🥝","🍍"];
  let cards = [...icons, ...icons]; // duplicate for pairs
  let firstCard = null, secondCard = null;
  let lockBoard = false;
  let moves = 0, matches = 0;
  let time = 0, timerInterval;

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function startGame() {
    cards = shuffle(cards);
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";
    cards.forEach(icon => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.dataset.icon = icon;
      card.addEventListener("click", flipCard);
      board.appendChild(card);
    });
    moves = 0;
    matches = 0;
    time = 0;
    document.getElementById("moves").textContent = moves;
    document.getElementById("timer").textContent = time;
    document.getElementById("winMessage").textContent = "";
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      time++;
      document.getElementById("timer").textContent = time;
    }, 1000);
  }

  function flipCard() {
    if (lockBoard || this.classList.contains("flipped") || this.classList.contains("matched")) return;
    this.textContent = this.dataset.icon;
    this.classList.add("flipped");

    if (!firstCard) {
      firstCard = this;
    } else {
      secondCard = this;
      lockBoard = true;
      moves++;
      document.getElementById("moves").textContent = moves;
      checkMatch();
    }
  }

  function checkMatch() {
    if (firstCard.dataset.icon === secondCard.dataset.icon) {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      matches++;
      resetTurn();
      if (matches === icons.length) {
        gameWon();
      }
    } else {
      setTimeout(() => {
        firstCard.textContent = "";
        secondCard.textContent = "";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetTurn();
      }, 800);
    }
  }

  function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
  }

  function gameWon() {
    clearInterval(timerInterval);
    document.getElementById("winMessage").textContent =
      `🎉 You won in ${moves} moves and ${time} seconds!`;
  }

  startGame();