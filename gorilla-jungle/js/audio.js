import { storage } from "./storage.js";

let ctx;
let master;
let musicGain;
let sfxGain;
let musicNodes = [];
let started = false;

function ensure() {
  if (ctx) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  ctx = new AudioCtx();
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);

  musicGain = ctx.createGain();
  sfxGain = ctx.createGain();
  musicGain.connect(master);
  sfxGain.connect(master);
  applyPrefs();
}

export function applyPrefs() {
  if (!musicGain || !sfxGain) return;
  musicGain.gain.value = storage.getMusic() ? 0.22 : 0;
  sfxGain.gain.value = storage.getSfx() ? 0.85 : 0;
}

export async function resumeAudio() {
  ensure();
  if (ctx.state === "suspended") await ctx.resume();
  if (!started) {
    startMusic();
    started = true;
  }
}

function tone(freq, type, dur, gain = 0.2, dest = sfxGain, slide) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, ctx.currentTime + dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(g);
  g.connect(dest);
  osc.start();
  osc.stop(ctx.currentTime + dur + 0.02);
}

function noiseBurst(dur, cutoff, gain = 0.12) {
  if (!ctx) return;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = cutoff;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(sfxGain);
  src.start();
}

export const sfx = {
  click() {
    tone(640, "triangle", 0.07, 0.12);
  },
  flap() {
    tone(280, "square", 0.09, 0.08, sfxGain, 420);
    noiseBurst(0.08, 1800, 0.05);
  },
  grunt() {
    tone(120, "sawtooth", 0.16, 0.1, sfxGain, 80);
  },
  score() {
    tone(523, "triangle", 0.12, 0.14);
    tone(784, "triangle", 0.16, 0.1);
  },
  milestone() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => tone(f, "triangle", 0.18, 0.12), i * 70);
    });
  },
  hit() {
    noiseBurst(0.22, 280, 0.22);
    tone(90, "sawtooth", 0.28, 0.18, sfxGain, 40);
  },
  over() {
    tone(330, "triangle", 0.22, 0.12, sfxGain, 180);
    setTimeout(() => tone(196, "triangle", 0.4, 0.14, sfxGain, 90), 180);
  },
};

function startMusic() {
  const notes = [196, 247, 294, 330, 392, 330, 294, 247];
  let step = 0;
  const pulse = () => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = notes[step % notes.length];
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
    osc.connect(g);
    g.connect(musicGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
    musicNodes.push(osc);
    step += 1;
  };
  pulse();
  const id = setInterval(pulse, 520);

  const chirp = () => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    const f = 900 + Math.random() * 700;
    osc.frequency.setValueAtTime(f, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(f * 1.4, ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(g);
    g.connect(musicGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  };
  const chirpId = setInterval(chirp, 1600);

  const drone = ctx.createOscillator();
  const droneGain = ctx.createGain();
  drone.type = "sine";
  drone.frequency.value = 98;
  droneGain.gain.value = 0.08;
  drone.connect(droneGain);
  droneGain.connect(musicGain);
  drone.start();
  musicNodes.push(drone, { stop() { clearInterval(id); clearInterval(chirpId); } });
}
