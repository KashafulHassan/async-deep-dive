// Self-tests: assert the behaviors claimed in the guide and print PASS/FAIL.

function runTests() {
  const out = document.getElementById("out-tests");
  const results = [];
  const check = (name, cond) => results.push((cond ? "PASS" : "FAIL") + " - " + name);

  // Test 1: microtasks run before the next macrotask.
  const order = [];
  Promise.resolve().then(() => {
    order.push("micro");
    check("microtask ran before setTimeout", !order.includes("macro"));
  });
  setTimeout(() => {
    order.push("macro");
    check("setTimeout ran after microtask", order[0] === "micro");
  }, 0);

  // Test 2: promise chain recovers after catch.
  Promise.reject(new Error("x"))
    .catch(() => "recovered")
    .then((v) => check("chain resumes after catch with value", v === "recovered"));

  // Test 3: debounce fires once for a burst.
  const burst = debounce(() => burstCount++, 60);
  let burstCount = 0;
  burst(); burst(); burst();
  setTimeout(() => check("debounce fired exactly once for 3 rapid calls", burstCount === 1), 200);

  // Test 4: throttle drops calls within the limit.
  const ping = throttle(() => throttleCount++, 100);
  let throttleCount = 0;
  ping(); ping(); ping();
  setTimeout(() => check("throttle fired once for 3 calls in a row", throttleCount === 1), 200);

  // Test 5: AbortController rejects with AbortError.
  const ctl = new AbortController();
  fetch("https://httpbin.org/delay/3", { signal: ctl.signal })
    .then(() => check("abort: fetch should not have completed", false))
    .catch((err) => check("abort rejects with AbortError", err.name === "AbortError"));
  setTimeout(() => ctl.abort(), 50);

  // Test 6: async function returns a promise that resolves to the return value.
  (async () => 42)().then((v) => check("async fn returns a promise resolving to 42", v === 42));

  setTimeout(() => {
    const fails = results.filter((r) => r.startsWith("FAIL")).length;
    out.textContent = results.join("\n") + "\n\n" + (fails === 0 ? "ALL TESTS PASSED" : fails + " TEST(S) FAILED");
  }, 600);
}