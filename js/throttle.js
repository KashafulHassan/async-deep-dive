// Demo 6: throttle. Run fn at most once per `limit` ms.

function throttle(fn, limit) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn.apply(this, args);
    }
    // everything in between is dropped
  };
}

function setupThrottleDemo() {
  const zone = document.getElementById("hotzone");
  const out = document.getElementById("out-throttle");
  let moves = 0;
  let fired = 0;

  const onMouseMove = throttle(() => {
    fired += 1;
    out.textContent = "moves: " + moves + " | handler fired: " + fired;
  }, 500);

  zone.addEventListener("mousemove", () => {
    moves += 1;
    onMouseMove();
  });
}