// Demo 4: async/await error handling with try/catch, and finally.

function failAfter(ms, message) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
}

async function runErrorsDemo() {
  const out = document.getElementById("out-errors");
  out.textContent = "";

  // Pattern 1: try/catch around await.
  try {
    log(out, "calling failing task...");
    await failAfter(150, "task failed on purpose");
    log(out, "this line never runs");
  } catch (err) {
    log(out, "caught with try/catch: " + err.message);
  } finally {
    log(out, "finally: cleanup always runs");
  }

  // Pattern 2: an unhandled rejection must still get a .catch():
  failAfter(100, "fire and forget failed").catch((err) =>
    log(out, "caught with .catch(): " + err.message)
  );

  // Pattern 3: catch at the call site.
  try {
    await runErrorsDemoInner();
  } catch (err) {
    log(out, "caught at call site: " + err.message);
  }
}

async function runErrorsDemoInner() {
  await failAfter(50, "inner failure");
}