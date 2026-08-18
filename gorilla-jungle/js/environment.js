import { WORLD } from "./config.js";

export function createWorld() {
  const farTrees = Array.from({ length: 9 }, (_, i) => ({
    x: i * 90,
    h: 90 + (i * 37) % 80,
    w: 48 + (i * 13) % 30,
  }));
  const midTrees = Array.from({ length: 8 }, (_, i) => ({
    x: i * 120,
    h: 160 + (i * 47) % 110,
    w: 70 + (i * 17) % 40,
    hue: 110 + (i * 9) % 25,
  }));
  const bushes = Array.from({ length: 12 }, (_, i) => ({
    x: i * 70,
    s: 18 + (i * 11) % 16,
  }));
  const flowers = Array.from({ length: 14 }, (_, i) => ({
    x: i * 55,
    c: ["#e85d75", "#f4d35e", "#ff8fab", "#7ad7f0"][i % 4],
  }));
  const vines = Array.from({ length: 7 }, (_, i) => ({
    x: 40 + i * 75,
    len: 50 + (i * 29) % 70,
  }));
  return { farTrees, midTrees, bushes, flowers, vines, t: 0 };
}

export function updateWorld(world, dt, speed) {
  world.t += dt;
  const move = (arr, key, wrap, factor) => {
    for (const item of arr) {
      item[key] -= speed * factor * dt;
      if (item[key] < -wrap) item[key] += wrap * Math.ceil(arr.length * 0.85);
    }
  };
  move(world.farTrees, "x", 90, 0.18);
  move(world.midTrees, "x", 120, 0.42);
  move(world.bushes, "x", 70, 0.85);
  move(world.flowers, "x", 55, 0.9);
  move(world.vines, "x", 75, 0.3);
}

export function drawWorld(ctx, world, intensity) {
  const w = WORLD.width;
  const h = WORLD.height;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#7ec8e3");
  sky.addColorStop(0.45, "#b7e38d");
  sky.addColorStop(1, "#3f8f45");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#8eb8d4";
  mountain(ctx, 40, 430, 180, 160);
  mountain(ctx, 180, 430, 240, 200);
  mountain(ctx, 340, 430, 200, 150);
  ctx.fillStyle = "#5d8aa2";
  mountain(ctx, 90, 430, 160, 110);

  ctx.fillStyle = "#16351f";
  ctx.fillRect(0, 0, w, 18);
  ctx.fillStyle = "#1f5a2c";
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 46, 16, 28, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = `rgba(18, 48, 28, ${0.35 + intensity * 0.12})`;
  for (const t of world.farTrees) silhouette(ctx, t.x, 430 - t.h, t.w, t.h);

  for (const v of world.vines) {
    ctx.strokeStyle = "#245c28";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(v.x, 0);
    ctx.quadraticCurveTo(v.x + Math.sin(world.t + v.x) * 10, v.len * 0.5, v.x + 6, v.len);
    ctx.stroke();
    ctx.fillStyle = "#3d9a44";
    ctx.beginPath();
    ctx.ellipse(v.x + 8, v.len, 10, 5, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const t of world.midTrees) {
    ctx.fillStyle = `hsl(${t.hue}, 42%, 28%)`;
    ctx.fillRect(t.x + t.w * 0.38, 430 - t.h * 0.35, t.w * 0.22, t.h * 0.5);
    foliage(ctx, t.x + t.w / 2, 430 - t.h * 0.45, t.w * 0.85, `hsl(${t.hue}, 55%, 34%)`);
    foliage(ctx, t.x + t.w / 2 - 10, 430 - t.h * 0.62, t.w * 0.7, `hsl(${t.hue + 8}, 50%, 30%)`);
  }

  const groundY = h - WORLD.ground;
  const dirt = ctx.createLinearGradient(0, groundY, 0, h);
  dirt.addColorStop(0, "#4a8a38");
  dirt.addColorStop(0.18, "#6b4226");
  dirt.addColorStop(1, "#3d2716");
  ctx.fillStyle = dirt;
  ctx.fillRect(0, groundY, w, WORLD.ground);

  ctx.fillStyle = "#3f9a46";
  ctx.beginPath();
  ctx.moveTo(0, groundY + 8);
  for (let x = 0; x <= w; x += 16) {
    ctx.lineTo(x, groundY - 6 - Math.sin(x * 0.2 + world.t) * 3);
  }
  ctx.lineTo(w, groundY + 18);
  ctx.closePath();
  ctx.fill();

  for (const b of world.bushes) {
    ctx.fillStyle = "#2f7a38";
    ctx.beginPath();
    ctx.ellipse(b.x, groundY + 6, b.s, b.s * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const f of world.flowers) {
    ctx.fillStyle = f.c;
    ctx.beginPath();
    ctx.arc(f.x, groundY + 10, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#5a3a22";
  ctx.beginPath();
  ctx.ellipse(70, h - 28, 22, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#4a2e18";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(200, groundY + 8);
  ctx.quadraticCurveTo(230, groundY + 30, 270, groundY + 12);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,220,0.12)";
  ctx.beginPath();
  ctx.ellipse(360, 90, 90, 50, 0, 0, Math.PI * 2);
  ctx.fill();
}

function mountain(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w / 2, y - h);
  ctx.lineTo(x + w, y);
  ctx.closePath();
  ctx.fill();
}

function silhouette(ctx, x, y, w, h) {
  ctx.fillRect(x + w * 0.4, y + h * 0.45, w * 0.2, h * 0.55);
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.38, w * 0.48, h * 0.32, 0, 0, Math.PI * 2);
  ctx.fill();
}

function foliage(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
  ctx.arc(x - r * 0.35, y + 8, r * 0.4, 0, Math.PI * 2);
  ctx.arc(x + r * 0.32, y + 6, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
}
