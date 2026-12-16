const audio = document.getElementById("song");
const btn = document.getElementById("musicBtn");
const label = document.getElementById("musicText");
let isPlaying = false;
btn.addEventListener("click", async () => {
  if (!isPlaying) {
    try {
      await audio.play();
      isPlaying = true;
      label.textContent = "pause our song";
    } catch (e) {
      label.textContent = "add our-song.mp3";
      alert("Tambahkan file MP3 bernama our-song.mp3 ke folder assets/audio, lalu tekan tombol ini lagi.");
    }
  } else {
    audio.pause();
    isPlaying = false;
    label.textContent = "play our song";
  }
});
document.getElementById("yesBtn").addEventListener("click", () => {
  document.getElementById("answer").textContent = "That makes me smile. Let's make the little moments count. ♡";
  hearts();
});
document.getElementById("slowBtn").addEventListener("click", () => {
  document.getElementById("answer").textContent = "Of course. We can take our time, one lovely moment at a time. ♡";
});
function hearts() {
  for (let i=0;i<14;i++) {
    const h=document.createElement("span");
    h.textContent=["♡","✿","✧"][Math.floor(Math.random()*3)];
    h.style.cssText=`position:fixed;z-index:20;pointer-events:none;left:${Math.random()*100}vw;top:75vh;color:#c98791;font-size:${16+Math.random()*15}px;animation:rise ${1.5+Math.random()}s ease-out forwards`;
    document.body.appendChild(h);setTimeout(()=>h.remove(),2600);
  }
}
const s=document.createElement("style");s.textContent="@keyframes rise{to{transform:translateY(-65vh) rotate(30deg);opacity:0}}";document.head.appendChild(s);

// Catch the Hearts mini-game
const gameField = document.getElementById("gameField");
const startGameBtn = document.getElementById("startGame");
const scoreDisplay = document.getElementById("heartScore");
const timeDisplay = document.getElementById("heartTime");
const gameMessage = document.getElementById("gameMessage");
const gameHint = document.getElementById("gameHint");
let gameScore = 0;
let gameTime = 20;
let gameActive = false;
let gameClock = null;
let heartSpawner = null;

function startHeartGame() {
  if (gameActive) return;
  gameScore = 0;
  gameTime = 20;
  gameActive = true;
  scoreDisplay.textContent = gameScore;
  timeDisplay.textContent = gameTime;
  gameMessage.hidden = true;
  gameHint.textContent = "Catch as many as you can! ♡";
  gameField.querySelectorAll(".falling-heart").forEach(el => el.remove());
  spawnHeart();
  heartSpawner = setInterval(spawnHeart, 620);
  gameClock = setInterval(() => {
    gameTime--;
    timeDisplay.textContent = gameTime;
    if (gameTime <= 0) endHeartGame();
  }, 1000);
}

function spawnHeart() {
  if (!gameActive) return;
  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "falling-heart";
  heart.textContent = ["♡", "♥", "ღ"][Math.floor(Math.random() * 3)];
  heart.setAttribute("aria-label", "Catch heart");
  heart.style.left = `${4 + Math.random() * 88}%`;
  heart.style.animationDuration = `${2.1 + Math.random() * 1.2}s`;
  heart.addEventListener("click", () => {
    if (!gameActive || heart.dataset.caught) return;
    heart.dataset.caught = "true";
    gameScore++;
    scoreDisplay.textContent = gameScore;
    heart.textContent = "+1";
    heart.style.animationPlayState = "paused";
    heart.style.opacity = ".6";
    setTimeout(() => heart.remove(), 180);
  });
  heart.addEventListener("animationend", () => heart.remove());
  gameField.appendChild(heart);
}

function endHeartGame() {
  gameActive = false;
  clearInterval(gameClock);
  clearInterval(heartSpawner);
  gameField.querySelectorAll(".falling-heart").forEach(el => el.remove());
  gameMessage.hidden = false;
  gameMessage.innerHTML = `<span class="game-big-heart">♡</span><p>You caught ${gameScore} hearts!</p><button id="restartGame" class="yes-btn" type="button">Play again ♡</button>`;
  document.getElementById("restartGame").addEventListener("click", startHeartGame);
  gameHint.textContent = gameScore >= 20 ? "Wow, you caught so much love! You deserve all the hearts. ♡" : "Every heart is a little reminder that someone is thinking of you. ♡";
}

startGameBtn.addEventListener("click", startHeartGame);
