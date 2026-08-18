export const WORLD = {
  width: 480,
  height: 800,
  ground: 92,
  ceiling: 8,
};

export const PHYSICS = {
  gravity: 1680,
  flap: -430,
  maxFall: 980,
  maxRise: -640,
  gorillaX: 132,
};

export const GORILLA = {
  width: 58,
  height: 52,
  hitPad: 10,
};

export const OBSTACLES = {
  startGap: 228,
  minGap: 154,
  width: 78,
  spawnX: 540,
  spacing: 290,
  types: ["trunk", "bamboo", "rock", "vine", "branch"],
};

export const DIFFICULTY = {
  startSpeed: 168,
  maxSpeed: 318,
  movingFromScore: 12,
  extraTypesFrom: 6,
};

export const STATES = {
  MENU: "MENU",
  HOW: "HOW",
  COUNTDOWN: "COUNTDOWN",
  PLAYING: "PLAYING",
  PAUSED: "PAUSED",
  OVER: "OVER",
};

export const STORAGE_KEYS = {
  best: "gorillaJungle.best",
  music: "gorillaJungle.music",
  sfx: "gorillaJungle.sfx",
  seenHelp: "gorillaJungle.seenHelp",
};

export const MILESTONES = [10, 25, 50, 100];

export const QUOTES = [
  "Oof. Even kings of the jungle miss a vine.",
  "That tree had main-character energy.",
  "Banana break recommended.",
  "The canopy remains undefeated.",
  "Almost flew like a legend. Almost.",
];
