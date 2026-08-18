export function createInput(onFlap, isFlapTarget) {
  const down = new Set();

  function flapFromEvent(e) {
    if (!isFlapTarget(e)) return;
    if (e.type === "keydown") {
      if (e.repeat) return;
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      e.preventDefault();
    } else {
      e.preventDefault();
    }
    onFlap();
  }

  window.addEventListener("keydown", flapFromEvent);
  window.addEventListener("mousedown", flapFromEvent);
  window.addEventListener("touchstart", flapFromEvent, { passive: false });

  window.addEventListener("keydown", (e) => down.add(e.code));
  window.addEventListener("keyup", (e) => down.delete(e.code));

  return {
    isPauseKey(e) {
      return e.code === "Escape" || e.code === "KeyP";
    },
  };
}
