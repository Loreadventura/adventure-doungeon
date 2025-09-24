let playerHP = 10;
let monsterHP = 5;
let score = 0;

function playCard(playerCard) {
  const cards = ["red", "green", "blue"];
  const monsterCard = cards[Math.floor(Math.random() * cards.length)];
  let narration = `👹 Monster mengeluarkan kartu ${monsterCard.toUpperCase()}! `;

  // --- Rules Pertarungan ---
  if (playerCard === "green" && monsterCard === "green") {
    narration += "Kalian saling bicara... jalan terbuka!";
    score++;
  } else if (playerCard === "red" && monsterCard === "green") {
    narration +=
      "⚔️ Kamu menyerang monster yang mencoba bicara! Monster terluka!";
    monsterHP--;
    score++;
  } else if (playerCard === "green" && monsterCard === "red") {
    narration += "👹 Monster menyerang saat kamu mencoba bicara! Kamu terluka!";
    playerHP--;
  } else if (playerCard === "blue" && monsterCard === "red") {
    narration += "✨ Spell-mu mengalahkan serangan monster!";
    monsterHP--;
    score++;
  } else if (playerCard === "red" && monsterCard === "blue") {
    narration += "💥 Monster menggunakan spell! Kamu terkena serangan balik!";
    playerHP--;
  } else if (playerCard === "blue" && monsterCard === "green") {
    narration += "🔮 Kamu melancarkan mantra, monster kebingungan!";
    monsterHP--;
    score++;
  } else if (playerCard === "green" && monsterCard === "blue") {
    narration +=
      "👹 Monster memakai spell, pembicaraanmu gagal! Kamu kena dampaknya!";
    playerHP--;
  } else {
    narration += "Pertarungan imbang... tidak ada yang menang.";
  }

  // --- Update UI ---
  document.getElementById("narration").textContent = narration;
  document.getElementById("playerHP").textContent = playerHP;
  document.getElementById("monsterHP").textContent = monsterHP;
  document.getElementById("score").textContent = score;

  // --- Kondisi Kalah / Menang ---
  if (playerHP <= 0) {
    document.getElementById("narration").textContent =
      "☠️ Kamu kalah! Dungeon menelanmu...";
    disableCards();
  }
  if (monsterHP <= 0) {
    document.getElementById("narration").textContent =
      "🏆 Monster dikalahkan! Kamu melanjutkan perjalanan...";
    monsterHP = 5; // spawn monster baru
  }
}

function disableCards() {
  const buttons = document.querySelectorAll(".medieval-card");
  buttons.forEach((btn) => (btn.disabled = true));
}
