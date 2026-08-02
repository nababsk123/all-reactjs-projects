(function () {
  'use strict';

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const GAME_WIDTH = 400;
  const GAME_HEIGHT = 600;

  const GRAVITY = 0.45;
  const JUMP_FORCE = -8.5;
  const MAX_VELOCITY = 12;

  const PLAYER_X = 90;
  const PLAYER_SIZE = 36;

  const PILLAR_WIDTH = 60;
  const PILLAR_GAP = 150;
  const PILLAR_SPEED = 2.5;
  const PILLAR_SPAWN_INTERVAL = 1800;
  const PILLAR_MIN_MARGIN = 80;

  const STATE = {
    START: 'start',
    PLAYING: 'playing',
    GAME_OVER: 'gameOver',
  };

  let state = STATE.START;
  let score = 0;
  let bestScore = parseInt(localStorage.getItem('flappyMonkeyBest') || '0', 10);

  let player = {
    x: PLAYER_X,
    y: GAME_HEIGHT / 2,
    velocity: 0,
    rotation: 0,
  };

  let pillars = [];
  let lastSpawnTime = 0;
  let animationId = null;
  let lastTimestamp = 0;

  function resizeCanvas() {
    const container = document.getElementById('game-container');
    const maxWidth = container.clientWidth;
    const maxHeight = container.clientHeight;
    const padding = 16;

    const scale = Math.min(
      (maxWidth - padding) / GAME_WIDTH,
      (maxHeight - padding) / GAME_HEIGHT
    );

    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;
    canvas.style.width = `${GAME_WIDTH * scale}px`;
    canvas.style.height = `${GAME_HEIGHT * scale}px`;
  }

  function resetGame() {
    player.y = GAME_HEIGHT / 2;
    player.velocity = 0;
    player.rotation = 0;
    pillars = [];
    score = 0;
    lastSpawnTime = 0;
  }

  function jump() {
    if (state === STATE.START) {
      state = STATE.PLAYING;
      resetGame();
      player.velocity = JUMP_FORCE;
      return;
    }

    if (state === STATE.GAME_OVER) {
      state = STATE.START;
      resetGame();
      return;
    }

    if (state === STATE.PLAYING) {
      player.velocity = JUMP_FORCE;
    }
  }

  function spawnPillar() {
    const minY = PILLAR_MIN_MARGIN;
    const maxY = GAME_HEIGHT - PILLAR_MIN_MARGIN - PILLAR_GAP;
    const gapY = minY + Math.random() * (maxY - minY);

    pillars.push({
      x: GAME_WIDTH + PILLAR_WIDTH,
      gapY,
      scored: false,
    });
  }

  function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
    gradient.addColorStop(0, '#0d2818');
    gradient.addColorStop(0.4, '#1a3d2e');
    gradient.addColorStop(0.7, '#0f2b1f');
    gradient.addColorStop(1, '#081a12');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  }

  function drawJungleDetails() {
    ctx.save();
    ctx.globalAlpha = 0.15;

    for (let i = 0; i < 8; i++) {
      const x = (i * 55 + 20) % GAME_WIDTH;
      const h = 40 + (i % 3) * 20;
      ctx.fillStyle = '#2d6b3a';
      ctx.beginPath();
      ctx.moveTo(x, GAME_HEIGHT);
      ctx.lineTo(x + 25, GAME_HEIGHT - h);
      ctx.lineTo(x + 50, GAME_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }

    ctx.globalAlpha = 0.08;
    for (let i = 0; i < 12; i++) {
      const x = (i * 38) % GAME_WIDTH;
      const y = 30 + (i % 4) * 15;
      ctx.fillStyle = '#4a9e5c';
      ctx.beginPath();
      ctx.arc(x, y, 8 + (i % 3) * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawFirePillar(x, topHeight, bottomY) {
    const w = PILLAR_WIDTH;

    function drawFlameSegment(sx, sy, sw, sh, isTop) {
      const flameGrad = ctx.createLinearGradient(sx, sy, sx + sw, sy + (isTop ? sh : -sh));
      if (isTop) {
        flameGrad.addColorStop(0, '#ff4500');
        flameGrad.addColorStop(0.3, '#ff6600');
        flameGrad.addColorStop(0.6, '#ffaa00');
        flameGrad.addColorStop(1, '#ffcc00');
      } else {
        flameGrad.addColorStop(0, '#ffcc00');
        flameGrad.addColorStop(0.3, '#ffaa00');
        flameGrad.addColorStop(0.6, '#ff6600');
        flameGrad.addColorStop(1, '#cc2200');
      }

      ctx.fillStyle = flameGrad;
      ctx.fillRect(sx + 4, sy, sw - 8, sh);

      ctx.fillStyle = 'rgba(255, 200, 50, 0.4)';
      ctx.fillRect(sx + 12, sy + (isTop ? sh * 0.1 : 0), sw - 24, sh * 0.3);

      ctx.font = '18px serif';
      ctx.textAlign = 'center';
      const emojiY = isTop ? sy + sh - 14 : sy + 16;
      for (let row = 0; row < Math.floor(sh / 22); row++) {
        ctx.fillText('🔥', sx + w / 2, emojiY + row * 22);
      }
    }

    if (topHeight > 0) {
      drawFlameSegment(x, 0, w, topHeight, true);
    }

    const bottomHeight = GAME_HEIGHT - bottomY;
    if (bottomHeight > 0) {
      drawFlameSegment(x, bottomY, w, bottomHeight, false);
    }

    ctx.strokeStyle = 'rgba(255, 100, 0, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, 0, w - 4, topHeight);
    ctx.strokeRect(x + 2, bottomY, w - 4, bottomHeight);
  }

  function drawPlayer() {
    const { x, y, rotation } = player;
    const size = PLAYER_SIZE;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    ctx.font = `${size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🐒', 0, 2);

    ctx.restore();
  }

  function drawScore() {
    ctx.save();
    ctx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeText(String(score), GAME_WIDTH / 2, 55);
    ctx.fillText(String(score), GAME_WIDTH / 2, 55);
    ctx.restore();
  }

  function drawStartScreen() {
    ctx.save();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.font = 'bold 38px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffcc00';
    ctx.strokeStyle = '#ff6600';
    ctx.lineWidth = 3;
    ctx.strokeText('Flappy Monkey', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 80);
    ctx.fillText('Flappy Monkey', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 80);

    ctx.font = '56px serif';
    ctx.fillText('🐒', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 10);

    ctx.font = '18px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#e0e0e0';
    ctx.fillText('Tap or Press Space to Jump', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50);

    ctx.font = '14px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#aaa';
    ctx.fillText('Avoid the fire pillars!', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 80);

    if (bestScore > 0) {
      ctx.fillStyle = '#ffaa00';
      ctx.fillText(`Best: ${bestScore}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 110);
    }

    ctx.restore();
  }

  function drawGameOverScreen() {
    ctx.save();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.font = 'bold 32px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff4444';
    ctx.strokeStyle = '#aa0000';
    ctx.lineWidth = 2;
    ctx.strokeText('Game Over', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 90);
    ctx.fillText('Game Over', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 90);

    ctx.font = '20px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 - 30);

    ctx.fillStyle = '#ffcc00';
    ctx.fillText(`Best: ${bestScore}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 5);

    const btnW = 200;
    const btnH = 44;
    const btnX = (GAME_WIDTH - btnW) / 2;
    const btnY = GAME_HEIGHT / 2 + 40;

    ctx.fillStyle = '#ff6600';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH, 10);
    ctx.fill();

    ctx.strokeStyle = '#ffcc00';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = 'bold 18px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Tap to Restart', GAME_WIDTH / 2, btnY + 28);

    ctx.restore();
  }

  function getPlayerBounds() {
    const padding = 6;
    return {
      left: player.x - PLAYER_SIZE / 2 + padding,
      right: player.x + PLAYER_SIZE / 2 - padding,
      top: player.y - PLAYER_SIZE / 2 + padding,
      bottom: player.y + PLAYER_SIZE / 2 - padding,
    };
  }

  function checkCollision() {
    const bounds = getPlayerBounds();

    if (bounds.top <= 0 || bounds.bottom >= GAME_HEIGHT) {
      return true;
    }

    for (const pillar of pillars) {
      const pillarLeft = pillar.x;
      const pillarRight = pillar.x + PILLAR_WIDTH;
      const gapTop = pillar.gapY;
      const gapBottom = pillar.gapY + PILLAR_GAP;

      if (bounds.right > pillarLeft && bounds.left < pillarRight) {
        if (bounds.top < gapTop || bounds.bottom > gapBottom) {
          return true;
        }
      }
    }

    return false;
  }

  function updatePlaying(deltaMs) {
    player.velocity += GRAVITY;
    player.velocity = Math.min(player.velocity, MAX_VELOCITY);
    player.y += player.velocity;

    player.rotation = Math.min(Math.max(player.velocity * 0.04, -0.5), 1.2);

    const now = performance.now();
    if (now - lastSpawnTime >= PILLAR_SPAWN_INTERVAL) {
      spawnPillar();
      lastSpawnTime = now;
    }

    for (const pillar of pillars) {
      pillar.x -= PILLAR_SPEED;

      if (!pillar.scored && pillar.x + PILLAR_WIDTH < player.x) {
        pillar.scored = true;
        score++;
      }
    }

    pillars = pillars.filter((p) => p.x + PILLAR_WIDTH > -10);

    if (checkCollision()) {
      state = STATE.GAME_OVER;
      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('flappyMonkeyBest', String(bestScore));
      }
    }
  }

  function draw() {
    drawBackground();
    drawJungleDetails();

    for (const pillar of pillars) {
      drawFirePillar(pillar.x, pillar.gapY, pillar.gapY + PILLAR_GAP);
    }

    if (state !== STATE.START) {
      drawPlayer();
    }

    if (state === STATE.PLAYING) {
      drawScore();
    }

    if (state === STATE.START) {
      drawStartScreen();
    }

    if (state === STATE.GAME_OVER) {
      drawScore();
      drawGameOverScreen();
    }
  }

  function gameLoop(timestamp) {
    const deltaMs = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    if (state === STATE.PLAYING) {
      updatePlaying(deltaMs);
    }

    draw();
    animationId = requestAnimationFrame(gameLoop);
  }

  function handleInput(e) {
    if (e.type === 'keydown' && e.code !== 'Space') return;
    if (e.type === 'keydown') e.preventDefault();

    jump();
  }

  canvas.addEventListener('mousedown', (e) => {
    e.preventDefault();
    jump();
  });

  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    jump();
  }, { passive: false });

  document.addEventListener('keydown', handleInput);

  window.addEventListener('resize', resizeCanvas);

  resizeCanvas();
  lastTimestamp = performance.now();
  animationId = requestAnimationFrame(gameLoop);
})();
