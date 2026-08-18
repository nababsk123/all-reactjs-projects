import { GORILLA, PHYSICS, WORLD } from "./config.js";

export function createGorilla() {
  return {
    x: PHYSICS.gorillaX,
    y: WORLD.height * 0.42,
    vy: 0,
    rot: 0,
    flapT: 0,
    squash: 1,
    stretch: 1,
    dead: false,
    deathT: 0,
    blink: 0,
  };
}

export function resetGorilla(g) {
  g.x = PHYSICS.gorillaX;
  g.y = WORLD.height * 0.42;
  g.vy = 0;
  g.rot = 0;
  g.flapT = 0;
  g.squash = 1;
  g.stretch = 1;
  g.dead = false;
  g.deathT = 0;
}

export function flapGorilla(g) {
  if (g.dead) return;
  g.vy = PHYSICS.flap;
  g.flapT = 1;
  g.squash = 1.18;
  g.stretch = 0.86;
}

export function updateGorilla(g, dt) {
  g.flapT = Math.max(0, g.flapT - dt * 3.4);
  g.blink += dt;
  if (!g.dead) {
    g.vy = Math.min(PHYSICS.maxFall, g.vy + PHYSICS.gravity * dt);
    g.vy = Math.max(PHYSICS.maxRise, g.vy);
    g.y += g.vy * dt;
    g.rot = Math.max(-0.55, Math.min(0.9, g.vy / 900));
    const targetSquash = g.vy < 0 ? 0.92 : 1.08;
    const targetStretch = g.vy < 0 ? 1.1 : 0.94;
    g.squash += (targetSquash - g.squash) * Math.min(1, dt * 10);
    g.stretch += (targetStretch - g.stretch) * Math.min(1, dt * 10);
  } else {
    g.deathT += dt;
    g.vy += PHYSICS.gravity * 0.85 * dt;
    g.y += g.vy * dt;
    g.rot += dt * 5.2;
    g.squash = 1.12;
    g.stretch = 0.88;
  }
}

export function gorillaHitbox(g) {
  return {
    x: g.x - GORILLA.width / 2 + GORILLA.hitPad,
    y: g.y - GORILLA.height / 2 + GORILLA.hitPad,
    w: GORILLA.width - GORILLA.hitPad * 2,
    h: GORILLA.height - GORILLA.hitPad * 2,
  };
}

export function drawGorilla(ctx, g) {
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.rotate(g.rot);
  ctx.scale(g.stretch, g.squash);

  const flap = Math.sin(g.flapT * Math.PI) * 0.9;
  const arm = g.dead ? 1.1 : -0.55 - flap;
  const falling = !g.dead && g.vy > 220;

  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(4, 28, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#4a2b18";
  rounded(ctx, -16, 2, 18, 26, 8);
  ctx.fill();
  ctx.save();
  ctx.translate(14, 8);
  ctx.rotate(arm);
  rounded(ctx, -6, 0, 14, 28, 7);
  ctx.fillStyle = "#5a341c";
  ctx.fill();
  ctx.fillStyle = "#3d2414";
  ctx.beginPath();
  ctx.ellipse(2, 26, 8, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#6b3f24";
  rounded(ctx, -24, -18, 48, 40, 16);
  ctx.fill();

  ctx.fillStyle = "#5a341c";
  ctx.beginPath();
  ctx.ellipse(-22, -16, 12, 11, -0.4, 0, Math.PI * 2);
  ctx.ellipse(22, -16, 12, 11, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e8c7a0";
  ctx.beginPath();
  ctx.ellipse(0, 2, 16, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 12, 11, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const closed = g.dead || (g.blink % 3.4 > 3.22);
  ctx.fillStyle = "#1b120c";
  if (closed) {
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "#1b120c";
    ctx.beginPath();
    ctx.moveTo(-9, -2);
    ctx.lineTo(-3, -2);
    ctx.moveTo(3, -2);
    ctx.lineTo(9, -2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-6, -2, 3.1, 0, Math.PI * 2);
    ctx.arc(6, -2, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(-5, -3.2, 1.1, 0, Math.PI * 2);
    ctx.arc(7, -3.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#1b120c";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (g.dead) {
    ctx.arc(0, 10, 5, 0.15, Math.PI - 0.15, true);
  } else if (falling) {
    ctx.arc(0, 12, 4.5, 0.2, Math.PI - 0.2);
  } else {
    ctx.arc(0, 9, 4.2, 0.15, Math.PI - 0.15);
  }
  ctx.stroke();

  ctx.fillStyle = "#3d2414";
  ctx.beginPath();
  ctx.ellipse(-8, 22, 7, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(10, 22, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (g.dead) {
    ctx.fillStyle = "#f4d35e";
    ctx.font = "bold 16px Trebuchet MS";
    ctx.fillText("@", 16, -18);
  }

  ctx.restore();
}

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
