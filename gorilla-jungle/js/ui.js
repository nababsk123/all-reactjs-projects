import { QUOTES } from "./config.js";
import { storage } from "./storage.js";

const $ = (id) => document.getElementById(id);

export function createUI() {
  return {
    menu: $("screen-menu"),
    how: $("screen-how"),
    countdown: $("screen-countdown"),
    pause: $("screen-pause"),
    over: $("screen-over"),
    hud: $("hud"),
    score: $("hud-score"),
    best: $("hud-best"),
    distance: $("distance-fill"),
    countdownText: $("countdown-text"),
    overScore: $("over-score"),
    overBest: $("over-best"),
    overQuote: $("over-quote"),
    overFace: $("over-face"),
    shareStatus: $("share-status"),
    toast: $("toast"),
    milestone: $("milestone"),
    btnMusic: $("btn-music"),
    btnSfx: $("btn-sfx"),
  };
}

export function hideAll(ui) {
  [ui.menu, ui.how, ui.countdown, ui.pause, ui.over].forEach((el) => el.classList.add("hidden"));
}

export function show(el) {
  el.classList.remove("hidden");
}

export function hide(el) {
  el.classList.add("hidden");
}

export function syncAudioButtons(ui) {
  ui.btnMusic.classList.toggle("on", storage.getMusic());
  ui.btnMusic.setAttribute("aria-pressed", storage.getMusic());
  ui.btnMusic.textContent = storage.getMusic() ? "Music On" : "Music Off";
  ui.btnSfx.classList.toggle("on", storage.getSfx());
  ui.btnSfx.setAttribute("aria-pressed", storage.getSfx());
  ui.btnSfx.textContent = storage.getSfx() ? "SFX On" : "SFX Off";
}

export function setHud(ui, score, best, distancePct) {
  ui.score.textContent = String(score);
  ui.best.textContent = String(best);
  ui.distance.style.width = `${Math.min(100, distancePct)}%`;
}

export function showGameOver(ui, score, best) {
  ui.overScore.textContent = String(score);
  ui.overBest.textContent = String(best);
  ui.overQuote.textContent = QUOTES[score % QUOTES.length];
  ui.overFace.textContent = score >= 25 ? "🙈" : score >= 10 ? "🥴" : "😵";
  hide(ui.shareStatus);
}

export function flashMilestone(ui, score) {
  ui.milestone.textContent = score === 100 ? "Jungle Legend!" : `${score}!`;
  ui.milestone.classList.remove("hidden");
  ui.milestone.style.animation = "none";
  void ui.milestone.offsetWidth;
  ui.milestone.style.animation = "milestone 0.9s ease";
  setTimeout(() => ui.milestone.classList.add("hidden"), 900);
}

export function toast(ui, msg) {
  ui.toast.textContent = msg;
  ui.toast.classList.remove("hidden");
  setTimeout(() => ui.toast.classList.add("hidden"), 1600);
}
