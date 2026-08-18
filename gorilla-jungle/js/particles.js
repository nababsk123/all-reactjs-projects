import { WORLD } from "./config.js";

export function createParticles() {
  return {
    leaves: Array.from({ length: 18 }, () => leaf()),
    bursts: [],
    dust: [],
  };
}

function leaf() {
  return {
    x: Math.random() * WORLD.width,
    y: Math.random() * WORLD.height,
    r: 4 + Math.random() * 5,
    rot: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 2,
    vy: 18 + Math.random() * 28,
    vx: -20 - Math.random() * 30,
    color: Math.random() > 0.5 ? "#d4e157" : "#66bb6a",
  };
}

export function spawnScoreBurst(p, x, y) {
  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    p.bursts.push({
      x,
      y,
      vx: Math.cos(a) * 90,
      vy: Math.sin(a) * 90,
      life: 0.55,
      color: i % 2 ? "#f4d35e" : "#fff6d8",
    });
  }
}

export function spawnHitDust(p, x, y) {
  for (let i = 0; i < 16; i++) {
    p.dust.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 220,
      vy: (Math.random() - 0.8) * 180,
      life: 0.45 + Math.random() * 0.25,
      color: "#6b3f24",
    });
  }
}

export function updateParticles(p, dt, speed, intensity) {
  for (const l of p.leaves) {
    l.x += l.vx * dt - speed * 0.15 * dt;
    l.y += l.vy * dt + Math.sin(l.x * 0.04) * 12 * dt;
    l.rot += l.spin * dt;
    if (l.y > WORLD.height) {
      l.y = -10;
      l.x = Math.random() * WORLD.width;
    }
    if (l.x < -20) l.x = WORLD.width + 10;
  }
  if (intensity > 0.6 && p.leaves.length < 28) p.leaves.push(leaf());

  const step = (arr) => {
    for (const b of arr) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 40 * dt;
      b.life -= dt;
    }
    return arr.filter((b) => b.life > 0);
  };
  p.bursts = step(p.bursts);
  p.dust = step(p.dust);
}

export function drawParticles(ctx, p) {
  for (const l of p.leaves) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.fillStyle = l.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, l.r, l.r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (const b of p.bursts) {
    ctx.globalAlpha = Math.max(0, b.life * 2);
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  for (const d of p.dust) {
    ctx.globalAlpha = Math.max(0, d.life * 2);
    ctx.fillStyle = d.color;
    ctx.fillRect(d.x, d.y, 5, 5);
    ctx.globalAlpha = 1;
  }
}
