<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap demo</title>
    <link href="bootstrap/css/bootstrap.min.css" rel="stylesheet">
  </head>
  <body>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Medieval Dungeon RPG</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500&family=MedievalSharp&display=swap" rel="stylesheet">
</head>
<body class="bg-dark text-light">

<div class="container mt-5">
  <h1 class="text-center mb-4">🏰 Dungeon RPG: Card of Fate</h1>

  <div class="card bg-green border-warning shadow-lg p-3 mb-3">
    <div id="narration" class="fs-5">
      Kamu melangkah masuk ke dungeon gelap... seekor monster menghadang jalanmu!
    </div>
  </div>

  <div class="text-center mb-4">
    <h4>💖 HP Player: <span id="playerHP">10</span></h4>
    <h4>👹 HP Monster: <span id="monsterHP">5</span></h4>
    <h4>⭐ Poin: <span id="score">0</span></h4>
  </div>

  <div class="row text-center">
    <div class="col">
      <button class="btn btn-danger btn-lg medieval-card" onclick="playCard('red')">🟥 Serang</button>
    </div>
    <div class="col">
      <button class="btn btn-success btn-lg medieval-card" onclick="playCard('green')">🟩 Bicara</button>
    </div>
    <div class="col">
      <button class="btn btn-primary btn-lg medieval-card" onclick="playCard('blue')">🟦 Spell</button>
    </div>
  </div>
</div>

<script src="script.js"></script>
</body>
</html>

    <script src="bootstrap/js/bootstrap.min.js"></script>
  </body>
</html>