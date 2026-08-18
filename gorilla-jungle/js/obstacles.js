import { DIFFICULTY, OBSTACLES, WORLD } from "./config.js";

function rand(a, b) {
  return a + Math.random() * (b - a);
}

function pickType(score) {
  const types = score >= DIFFICULTY.extraTypesFrom ? OBSTACLES.types : ["trunk", "bamboo", "rock"];
  return types[Math.floor(Math.random() * types.length)];
}

export function gapForScore(score) {
  const t = Math.min(1, score / 70);
  return OBSTACLES.startGap - (OBSTACLES.startGap - OBSTACLES.minGap) * t;
}

export function speedForScore(score) {
  const t = Math.min(1, score / 80);
  return DIFFICULTY.startSpeed + (DIFFICULTY.maxSpeed - DIFFICULTY.startSpeed) * t;
}

export function createObstacle(x, score) {
  const gap = gapForScore(score);
  const playableTop = WORLD.ceiling + 70;
  const playableBottom = WORLD.height - WORLD.ground - 70;
  const maxCenter = playableBottom - gap / 2;
  const minCenter = playableTop + gap / 2;
  const center = rand(minCenter, maxCenter);
  return {
    x,
    gap,
    center,
    w: OBSTACLES.width,
    type: pickType(score),
    scored: false,
    moving: score >= DIFFICULTY.movingFromScore && Math.random() < Math.min(0.55, 0.18 + score * 0.012),
    movePhase: Math.random() * Math.PI * 2,
    moveAmp: rand(18, 36),
    flowerSeed: Math.random() * 100,
  };
}

export function updateObstacles(list, dt, speed, score) {
  for (const o of list) {
    o.x -= speed * dt;
    if (o.moving) {
      o.movePhase += dt * 1.35;
      o.center += Math.sin(o.movePhase) * o.moveAmp * dt * 0.85;
      const minC = WORLD.ceiling + 70 + o.gap / 2;
      const maxC = WORLD.height - WORLD.ground - 70 - o.gap / 2;
      o.center = Math.max(minC, Math.min(maxC, o.center));
    }
  }
  while (list.length && list[0].x + list[0].w < -40) list.shift();
  const last = list[list.length - 1];
  if (!last || last.x < WORLD.width - OBSTACLES.spacing) {
    list.push(createObstacle((last ? last.x : WORLD.width) + OBSTACLES.spacing, score));
  }
}

export function obstacleBoxes(o) {
  const topH = o.center - o.gap / 2;
  const botY = o.center + o.gap / 2;
  return [
    { x: o.x, y: 0, w: o.w, h: topH },
    { x: o.x, y: botY, w: o.w, h: WORLD.height - botY },
  ];
}

export function drawObstacles(ctx, list) {
  for (const o of list) {
    const [top, bot] = obstacleBoxes(o);
    drawColumn(ctx, o, top, true);
    drawColumn(ctx, o, bot, false);
  }
}

function drawColumn(ctx, o, box, hanging) {
  const { x, y, w, h } = box;
  if (h <= 0) return;
  ctx.save();
  if (o.type === "bamboo") drawBamboo(ctx, x, y, w, h);
  else if (o.type === "rock") drawRock(ctx, x, y, w, h, hanging);
  else if (o.type === "vine") drawVine(ctx, x, y, w, h, hanging);
  else if (o.type === "branch") drawBranch(ctx, x, y, w, h, hanging);
  else drawTrunk(ctx, x, y, w, h);
  ctx.restore();
}

function drawTrunk(ctx, x, y, w, h) {
  const grd = ctx.createLinearGradient(x, y, x + w, y);
  grd.addColorStop(0, "#5a3218");
  grd.addColorStop(0.5, "#8a5530");
  grd.addColorStop(1, "#4a2712");
  ctx.fillStyle = grd;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(40,18,8,0.35)";
  ctx.lineWidth = 3;
  for (let i = 0; i < h; i += 22) {
    ctx.beginPath();
    ctx.moveTo(x + 8, y + i);
    ctx.quadraticCurveTo(x + w / 2, y + i + 8, x + w - 8, y + i);
    ctx.stroke();
  }
  ctx.fillStyle = "#2f7a3b";
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + (y < 40 ? h : 0), w * 0.7, 16, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBamboo(ctx, x, y, w, h) {
  const stalks = 3;
  const sw = w / stalks - 4;
  for (let i = 0; i < stalks; i++) {
    const sx = x + 4 + i * (sw + 4);
    ctx.fillStyle = i === 1 ? "#8fd15a" : "#62b03a";
    ctx.fillRect(sx, y, sw, h);
    ctx.strokeStyle = "#2f6c1e";
    ctx.lineWidth = 2;
    for (let yy = y + 16; yy < y + h; yy += 28) {
      ctx.beginPath();
      ctx.moveTo(sx, yy);
      ctx.lineTo(sx + sw, yy);
      ctx.stroke();
    }
  }
}

function drawRock(ctx, x, y, w, h, hanging) {
  ctx.fillStyle = "#6d7278";
  ctx.beginPath();
  if (hanging) {
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w - 8, y + h);
    ctx.quadraticCurveTo(x + w / 2, y + h + 18, x + 8, y + h);
  } else {
    ctx.moveTo(x + 8, y);
    ctx.quadraticCurveTo(x + w / 2, y - 18, x + w - 8, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.beginPath();
  ctx.ellipse(x + w * 0.3, y + h * 0.35, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3f8a46";
  ctx.fillRect(x + 10, hanging ? y + h - 8 : y, 12, 10);
}

function drawVine(ctx, x, y, w, h, hanging) {
  ctx.strokeStyle = "#2f6b28";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  const dir = hanging ? 1 : -1;
  ctx.moveTo(x + w / 2, hanging ? y : y + h);
  ctx.bezierCurveTo(x + 8, y + h * 0.3 * dir, x + w - 6, y + h * 0.6 * dir, x + w / 2, hanging ? y + h : y);
  ctx.stroke();
  ctx.fillStyle = "#4caf50";
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const ly = hanging ? y + h * t : y + h * (1 - t);
    ctx.beginPath();
    ctx.ellipse(x + w / 2 + Math.sin(i) * 10, ly, 12, 7, i, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBranch(ctx, x, y, w, h, hanging) {
  ctx.fillStyle = "#70431f";
  ctx.save();
  ctx.translate(x + w / 2, hanging ? y + h : y);
  ctx.rotate(hanging ? 0.08 : -0.08);
  ctx.fillRect(-w / 2, hanging ? -14 : 0, w + 16, 16);
  ctx.restore();
  ctx.fillStyle = "#3e8f3c";
  const base = hanging ? y + h : y;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(x + 10 + i * 14, base + (hanging ? -10 : 10), 16, 10, -0.4 + i * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#e85d75";
  ctx.beginPath();
  ctx.arc(x + w * 0.7, base + (hanging ? -18 : 16), 4, 0, Math.PI * 2);
  ctx.fill();
}
