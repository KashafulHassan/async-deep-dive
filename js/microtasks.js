// Demo 2: the microtask queue fully drains before the next macrotask.
// Even microtasks scheduled INSIDE microtasks run before setTimeout.

function runMicrotasksDemo() {
  const out = document.getElementById("out-microtasks");
  out.textContent = "";

  setTimeout(() => log(out, "5: setTimeout (macrotask)"), 0);

  setTimeout(() => log(out, "6: setTimeout 2"), 0);

  Promise.resolve()
    .then(() => {
      log(out, "2: microtask 1");
      // Queue another microtask from inside a microtask:
      return Promise.resolve();
    })
    .then(() => log(out, "3: microtask 2 (queued from microtask 1)"));

  queueMicrotask(() => log(out, "1: queueMicrotask"));

  log(out, "0: sync");
  // Order: 0, 1, 2, 3, then 5, 6. All microtasks beat both timers.
}