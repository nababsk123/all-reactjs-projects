import { STORAGE_KEYS } from "./config.js";

function readFlag(key, fallback = true) {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  return raw === "1";
}

export const storage = {
  getBest() {
    return Number(localStorage.getItem(STORAGE_KEYS.best) || 0);
  },
  setBest(score) {
    const best = Math.max(this.getBest(), score);
    localStorage.setItem(STORAGE_KEYS.best, String(best));
    return best;
  },
  getMusic() {
    return readFlag(STORAGE_KEYS.music, true);
  },
  setMusic(on) {
    localStorage.setItem(STORAGE_KEYS.music, on ? "1" : "0");
  },
  getSfx() {
    return readFlag(STORAGE_KEYS.sfx, true);
  },
  setSfx(on) {
    localStorage.setItem(STORAGE_KEYS.sfx, on ? "1" : "0");
  },
  hasSeenHelp() {
    return localStorage.getItem(STORAGE_KEYS.seenHelp) === "1";
  },
  markHelpSeen() {
    localStorage.setItem(STORAGE_KEYS.seenHelp, "1");
  },
};
