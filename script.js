const gameContainer = document.getElementById('game-container');
const player = document.querySelector('.player');
const scoreDisplay = document.getElementById('score-display');
const pauseMenu = document.getElementById('pause-menu');

const keys = {};

// Player Stats
let projectiles = [];
let playerPosition = window.innerWidth / 2 - 25;
let score = 0;
let timer = 0;
let timerInterval = null;
let lives = 3;
let level = 1;
let isPaused = false;
let lose = false;
let started = false;
let canShoot = true;

// Enemy Stats
let enemies = [];
let enemyProjectiles = [];
let enemySpeed = 5;
let enemyProjectileSpeed = 8;
let enemyFireCooldown = 1500;
let lastEnemyFireTime = 0;
let enemyDirection = 1;

// Input Handling
document.addEventListener('keydown', (e) => {
  if (e.key !== ' ') keys[e.key] = true;
  if (e.key === 'Escape') togglePause();
});

document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
  if (e.key === ' ' && !isPaused && !lose && started && canShoot) shootProjectile();
});

// UI & Timers
function startTimer() {
  timerInterval = setInterval(() => {
    timer++;
    if (timer >= 90) gameOver();
    document.getElementById('timer-display').textContent = `Time: ${formatTime()}`;
  }, 1000);
}

function formatTime() {
  let minutes = Math.floor(timer / 60);
  let seconds = timer % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Player Logic
function handlePlayerActions() {
  if (keys['ArrowLeft']) playerPosition = Math.max(25, playerPosition - 10);
  if (keys['ArrowRight']) playerPosition = Math.min(window.innerWidth - 25, playerPosition + 10);
  player.style.left = `${playerPosition}px`;
}

function shootProjectile() {
  const projectile = document.createElement('div');
  projectile.classList.add('projectile');
  projectile.style.left = `${playerPosition}px`;
  projectile.style.bottom = '70px';
  gameContainer.appendChild(projectile);
  projectiles.push(projectile);

  canShoot = false;
  setTimeout(() => canShoot = true, 300); // Simple fire rate limit
}

function updateProjectiles() {
  projectiles.forEach((projectile, index) => {
    const currentBottom = parseInt(projectile.style.bottom);
    projectile.style.bottom = `${currentBottom + 10}px`;

    if (currentBottom > window.innerHeight) {
      projectile.remove();
      projectiles.splice(index, 1);
    }

    enemies.forEach((enemy, enemyIndex) => {
      const projectileRect = projectile.getBoundingClientRect();
      const enemyRect = enemy.getBoundingClientRect();

      if (
        projectileRect.left < enemyRect.right &&
        projectileRect.right > enemyRect.left &&
        projectileRect.top < enemyRect.bottom &&
        projectileRect.bottom > enemyRect.top
      ) {
        projectile.remove();
        projectiles.splice(index, 1);
        enemy.remove();
        enemies.splice(enemyIndex, 1);
        score += 10 * level;
        scoreDisplay.textContent = `Score: ${score}`;
      }
    });
  });
}

// Enemy Logic
function createEnemies(rows, cols) {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const enemy = document.createElement('img');
      enemy.src = "./images/alien.png";
      enemy.classList.add('enemy');
      enemy.style.top = `${row * 40 + 20}px`;
      enemy.style.left = `${col * 40 + 20}px`;
      gameContainer.appendChild(enemy);
      enemies.push(enemy);
    }
  }
}

function updateEnemies() {
  let reverseDirection = false;
  enemies.forEach((enemy) => {
    const currentLeft = parseInt(enemy.style.left);
    if (currentLeft + 30 >= window.innerWidth || currentLeft <= 0) reverseDirection = true;
  });

  if (reverseDirection) enemyDirection *= -1;

  enemies.forEach((enemy) => {
    const currentLeft = parseInt(enemy.style.left);
    enemy.style.left = `${currentLeft + enemyDirection * enemySpeed}px`;
  });
}

function enemyFire() {
  const now = Date.now();
  if (now - lastEnemyFireTime < enemyFireCooldown) return;

  enemies.forEach((enemy) => {
    if (Math.random() < 0.1) {
      const projectile = document.createElement('div');
      projectile.classList.add('enemy-projectile');
      projectile.style.left = `${parseInt(enemy.style.left) + 15}px`;
      projectile.style.top = `${parseInt(enemy.style.top) + 30}px`;
      gameContainer.appendChild(projectile);
      enemyProjectiles.push(projectile);
    }
  });
  lastEnemyFireTime = now;
}

function updateEnemyProjectiles() {
  enemyProjectiles.forEach((projectile, index) => {
    const currentTop = parseInt(projectile.style.top);
    projectile.style.top = `${currentTop + enemyProjectileSpeed}px`;

    if (currentTop > window.innerHeight) {
      projectile.remove();
      enemyProjectiles.splice(index, 1);
    }

    const projectileLeft = parseInt(projectile.style.left);
    if (
      projectileLeft > playerPosition - 25 &&
      projectileLeft < playerPosition + 25 &&
      currentTop > window.innerHeight - 50
    ) {
      loseLife();
      projectile.remove();
      enemyProjectiles.splice(index, 1);
    }
  });
}

// Game State Management
function removeProjectiles() {
  projectiles.forEach(p => p.remove());
  projectiles = [];
  enemyProjectiles.forEach(p => p.remove());
  enemyProjectiles = [];
}

function loseLife() {
  lives--;
  document.getElementById('lives-count').textContent = lives;
  if (lives <= 0) gameOver();
}

function checkEnemies() {
  if (enemies.length === 0 && started && !lose) {
    if (level === 1) {
      togglePause("Wave 1 Cleared!<br>They're coming back stronger and faster.");
    } else if (level === 2) {
      togglePause("Wave 2 Cleared!<br>Only one final fleet remains.");
    } else if (level === 3) {
      winGame();
    }
  }
}

function gameOver() {
  clearInterval(timerInterval);
  removeProjectiles();
  isPaused = true;
  started = false;
  lose = true;

  const endScreen = document.createElement('div');
  endScreen.id = 'game-over';
  endScreen.innerHTML = `
    <p>Game Over.<br>The galaxy has fallen.</p>
    <p>Final Score: ${score}</p>
    <button onclick="location.reload()">Try Again</button>
  `;
  document.body.append(endScreen);
}

function winGame() {
  clearInterval(timerInterval);
  removeProjectiles();
  isPaused = true;
  started = false;

  const winScreen = document.createElement('div');
  winScreen.className = 'winner';
  winScreen.innerHTML = `
    <p class="winner-text">Mission Accomplished!</p>
    <p>You've defended the galaxy.</p>
    <p>Score: ${score} | Time: ${formatTime()}</p>
    <button class="restartBtn" onclick="location.reload()">Play Again</button>
  `;
  document.body.append(winScreen);
}

function togglePause(customText) {
  if (!lose && started) {
    isPaused = !isPaused;
    pauseMenu.style.display = isPaused ? 'block' : 'none';

    if (isPaused) {
      clearInterval(timerInterval);
      removeProjectiles(); // Clear screen of bullets during pause/between waves

      pauseMenu.innerHTML = `
        <p>${customText || 'Game Paused'}</p>
        <button class="continueBtn" id="continue-btn">Continue</button>
        <button class="restartBtn" onclick="location.reload()">Restart</button>
      `;

      document.getElementById('continue-btn').addEventListener('click', () => {
        togglePause();
      });

    } else {
      startTimer();
      // Level Progression logic runs when unpausing
      if (enemies.length === 0) {
        level++;
        document.getElementById('level-count').textContent = level;
        // Make enemies slightly faster each level
        enemySpeed += 1;
        enemyProjectileSpeed += 2;
        createEnemies(3, 6);
      }
    }
  }
}

// Core Loop
function gameLoop() {
  if (!isPaused && started && !lose) {
    handlePlayerActions();
    updateProjectiles();
    updateEnemyProjectiles();
    updateEnemies();
    enemyFire();
    checkEnemies();
  }
  requestAnimationFrame(gameLoop);
}

// Initialization
document.getElementById('start-button').addEventListener('click', () => {
  started = true;
  document.getElementById('start-game').remove();
  createEnemies(3, 6);
  startTimer();
  gameLoop();
});