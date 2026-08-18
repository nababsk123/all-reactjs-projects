import { MILESTONES, STATES, WORLD } from "./config.js";
import { aabb } from "./collision.js";
import { applyPrefs, resumeAudio, sfx } from "./audio.js";
import {
  createGorilla,
  drawGorilla,
  flapGorilla,
  gorillaHitbox,
  resetGorilla,
  updateGorilla,
} from "./gorilla.js";
import { createInput } from "./input.js";
import { createWorld, drawWorld, updateWorld } from "./environment.js";
import {
  createObstacle,
  drawObstacles,
  obstacleBoxes,
  speedForScore,
  updateObstacles,
} from "./obstacles.js";
import {
  createParticles,
  drawParticles,
  spawnHitDust,
  spawnScoreBurst,
  updateParticles,
} from "./particles.js";
import { storage } from "./storage.js";
import {
  createUI,
  flashMilestone,
  hide,
  hideAll,
  setHud,
  show,
  showGameOver,
  syncAudioButtons,
  toast,
} from "./ui.js";

export function startGame() {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const ui = createUI();
  syncAudioButtons(ui);

  const state = {
    mode: STATES.MENU,
    gorilla: createGorilla(),
    world: createWorld(),
    obstacles: [],
    particles: createParticles(),
    score: 0,
    best: storage.getBest(),
    distance: 0,
    speed: speedForScore(0),
    shake: 0,
    countT: 0,
    countVal: 3,
    last: performance.now(),
    firstHint: !storage.hasSeenHelp(),
    shownControlHint: false,
    pendingStart: false,
  };

  function setMode(mode) {
    state.mode = mode;
    hideAll(ui);
    hide(ui.hud);
    if (mode === STATES.MENU) {
      resetGorilla(state.gorilla);
      show(ui.menu);
    }
    if (mode === STATES.HOW) show(ui.how);
    if (mode === STATES.COUNTDOWN) show(ui.countdown);
    if (mode === STATES.PAUSED) {
      show(ui.hud);
      show(ui.pause);
    }
    if (mode === STATES.PLAYING) show(ui.hud);
    if (mode === STATES.OVER) {
      show(ui.hud);
      show(ui.over);
    }
  }

  function resetPlay() {
    resetGorilla(state.gorilla);
    state.obstacles = [
      createObstacle(520, 0),
      createObstacle(520 + 290, 0),
    ];
    state.particles = createParticles();
    state.score = 0;
    state.distance = 0;
    state.speed = speedForScore(0);
    state.shake = 0;
    state.countT = 0;
    state.countVal = 3;
    ui.countdownText.textContent = "3";
    setHud(ui, 0, state.best, 0);
  }

  function beginCountdown() {
    resetPlay();
    setMode(STATES.COUNTDOWN);
  }

  function flap() {
    if (state.mode === STATES.MENU) return;
    if (state.mode === STATES.COUNTDOWN || state.mode === STATES.PAUSED || state.mode === STATES.OVER || state.mode === STATES.HOW) {
      return;
    }
    if (state.mode === STATES.PLAYING) {
      flapGorilla(state.gorilla);
      sfx.flap();
      if (Math.random() < 0.22) sfx.grunt();
    }
  }

  createInput(flap, (e) => {
    const t = e.target;
    if (t && t.closest && t.closest("button")) return false;
    return true;
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Escape" || e.code === "KeyP") {
      if (state.mode === STATES.PLAYING) {
        sfx.click();
        setMode(STATES.PAUSED);
      } else if (state.mode === STATES.PAUSED) {
        sfx.click();
        setMode(STATES.PLAYING);
      }
    }
  });

  function bind(id, fn) {
    document.getElementById(id).addEventListener("click", async (e) => {
      e.stopPropagation();
      await resumeAudio();
      sfx.click();
      fn();
    });
  }

  bind("btn-play", () => {
    if (state.firstHint) {
      storage.markHelpSeen();
      state.firstHint = false;
      state.pendingStart = true;
      setMode(STATES.HOW);
      return;
    }
    beginCountdown();
  });
  bind("btn-how", () => setMode(STATES.HOW));
  bind("btn-how-back", () => {
    storage.markHelpSeen();
    state.firstHint = false;
    if (state.pendingStart) {
      state.pendingStart = false;
      beginCountdown();
    } else setMode(STATES.MENU);
  });
  bind("btn-pause", () => {
    if (state.mode === STATES.PLAYING) setMode(STATES.PAUSED);
  });
  bind("btn-resume", () => setMode(STATES.PLAYING));
  bind("btn-pause-restart", beginCountdown);
  bind("btn-pause-menu", () => setMode(STATES.MENU));
  bind("btn-restart", beginCountdown);
  bind("btn-over-menu", () => setMode(STATES.MENU));
  bind("btn-music", () => {
    storage.setMusic(!storage.getMusic());
    applyPrefs();
    syncAudioButtons(ui);
  });
  bind("btn-sfx", () => {
    storage.setSfx(!storage.getSfx());
    applyPrefs();
    syncAudioButtons(ui);
  });
  bind("btn-share", async () => {
    const text = `I scored ${state.score} in Gorilla Jungle! Can you beat me?`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Gorilla Jungle", text });
        ui.shareStatus.textContent = "Shared!";
      } else {
        await navigator.clipboard.writeText(text);
        ui.shareStatus.textContent = "Score copied to clipboard";
      }
    } catch {
      ui.shareStatus.textContent = "Sharing cancelled";
    }
    ui.shareStatus.classList.remove("hidden");
  });

  function kill() {
    if (state.gorilla.dead) return;
    state.gorilla.dead = true;
    state.gorilla.vy = -120;
    state.shake = 14;
    spawnHitDust(state.particles, state.gorilla.x, state.gorilla.y);
    sfx.hit();
    sfx.over();
    state.best = storage.setBest(state.score);
    showGameOver(ui, state.score, state.best);
    setTimeout(() => {
      if (state.mode === STATES.PLAYING) setMode(STATES.OVER);
    }, 650);
  }

  function award(o) {
    if (o.scored) return;
    if (o.x + o.w < state.gorilla.x) {
      o.scored = true;
      state.score += 1;
      spawnScoreBurst(state.particles, state.gorilla.x + 30, state.gorilla.y);
      sfx.score();
      if (MILESTONES.includes(state.score)) {
        flashMilestone(ui, state.score);
        sfx.milestone();
        toast(ui, state.score === 100 ? "Unstoppable ape!" : "Keep soaring!");
      }
    }
  }

  const view = { scale: 1, ox: 0, oy: 0 };

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    view.scale = Math.min(w / WORLD.width, h / WORLD.height);
    view.ox = (w - WORLD.width * view.scale) / 2;
    view.oy = (h - WORLD.height * view.scale) / 2;
  }
  resize();
  window.addEventListener("resize", resize);

  function loop(now) {
    const dt = Math.min(0.033, (now - state.last) / 1000);
    state.last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function update(dt) {
    const menuLike = state.mode === STATES.MENU || state.mode === STATES.HOW;
    const running = state.mode === STATES.PLAYING || state.mode === STATES.COUNTDOWN || menuLike;
    const speed = menuLike ? 70 : state.mode === STATES.PLAYING ? state.speed : state.mode === STATES.COUNTDOWN ? state.speed * 0.35 : 0;

    if (running && state.mode !== STATES.PAUSED) {
      updateWorld(state.world, dt, Math.max(40, speed));
      updateParticles(state.particles, dt, speed, Math.min(1, state.score / 40));
    }

    if (state.mode === STATES.COUNTDOWN) {
      state.countT += dt;
      const next = 3 - Math.floor(state.countT);
      if (next !== state.countVal && next >= 1) {
        state.countVal = next;
        ui.countdownText.textContent = String(next);
        ui.countdownText.style.animation = "none";
        void ui.countdownText.offsetWidth;
        ui.countdownText.style.animation = "countPop 0.55s ease";
      }
      if (state.countT >= 3) {
        ui.countdownText.textContent = "GO!";
      }
      if (state.countT >= 3.45) {
        setMode(STATES.PLAYING);
        if (!state.shownControlHint) {
          state.shownControlHint = true;
          toast(ui, "Tap, click, or Space to flap!");
        }
      }
    }

    if (state.mode === STATES.PLAYING) {
      state.speed = speedForScore(state.score);
      updateGorilla(state.gorilla, dt);
      updateObstacles(state.obstacles, dt, state.speed, state.score);
      state.distance += state.speed * dt;
      setHud(ui, state.score, state.best, (state.distance / 40) % 100);

      const box = gorillaHitbox(state.gorilla);
      if (box.y < WORLD.ceiling || box.y + box.h > WORLD.height - WORLD.ground + 6) kill();
      for (const o of state.obstacles) {
        award(o);
        for (const col of obstacleBoxes(o)) {
          if (aabb(box, col)) kill();
        }
      }
    } else if (state.mode === STATES.OVER && state.gorilla.dead) {
      updateGorilla(state.gorilla, dt);
    }

    if (state.shake > 0) state.shake *= Math.max(0, 1 - dt * 6);
  }

  function render() {
    ctx.fillStyle = "#0d2214";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.save();
    ctx.translate(view.ox, view.oy);
    ctx.scale(view.scale, view.scale);
    ctx.beginPath();
    ctx.rect(0, 0, WORLD.width, WORLD.height);
    ctx.clip();
    if (state.shake > 0.4) {
      ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    }
    const intensity = Math.min(1, state.score / 50);
    drawWorld(ctx, state.world, intensity);
    if (state.mode !== STATES.MENU && state.mode !== STATES.HOW) {
      drawObstacles(ctx, state.obstacles);
    }
    if (state.mode !== STATES.HOW) {
      if (state.mode === STATES.MENU) {
        state.gorilla.y = WORLD.height * 0.42 + Math.sin(performance.now() / 420) * 10;
        state.gorilla.flapT = (Math.sin(performance.now() / 180) + 1) / 2;
      }
      drawGorilla(ctx, state.gorilla);
    }
    drawParticles(ctx, state.particles);
    ctx.restore();
  }

  setHud(ui, 0, state.best, 0);
  setMode(STATES.MENU);
  requestAnimationFrame(loop);
}
