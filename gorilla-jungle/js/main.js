import { resumeAudio } from "./audio.js";
import { startGame } from "./game.js";

startGame();

const unlock = () => {
  resumeAudio();
  window.removeEventListener("pointerdown", unlock);
  window.removeEventListener("keydown", unlock);
};
window.addEventListener("pointerdown", unlock);
window.addEventListener("keydown", unlock);
