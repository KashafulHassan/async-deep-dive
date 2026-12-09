// Demo 5: debounce. Run fn only after `wait` ms of silence since the last call.

function debounce(fn, wait) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);   // cancel the pending call
    timer = setTimeout(() => {
      timer = null;
      fn.apply(this, args);           // only the last call survives
    }, wait);
  };
}

function setupDebounceDemo() {
  const input = document.getElementById("input-debounce");
  const out = document.getElementById("out-debounce");
  let keystrokes = 0;
  let fired = 0;

  const onType = debounce(() => {
    fired += 1;
    out.textContent +=
      "fired after 400ms silence (call #" + fired + ")\n";
  }, 400);

  input.addEventListener("input", () => {
    keystrokes += 1;
    out.textContent = "keystrokes so far: " + keystrokes +
      " | handler fired: " + fired + "\n";
    onType();
  });
}