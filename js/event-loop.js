// Demo 1: the order in which the event loop runs things.
// Rule: synchronous code first, then microtasks, then macrotasks.

function log(out, text) {
  out.textContent += text + "\n";
}

function runEventLoopDemo() {
  const out = document.getElementById("out-event-loop");
  out.textContent = "";

  log(out, "1: sync start");

  setTimeout(() => log(out, "4: setTimeout (macrotask)"), 0);

  Promise.resolve().then(() => log(out, "3: promise.then (microtask)"));

  log(out, "2: sync end");
  // Printed order is always 1, 2, 3, 4.
}