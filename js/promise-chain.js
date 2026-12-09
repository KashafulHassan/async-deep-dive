// Demo 3: chaining. Values flow down; .catch() recovers and the chain continues.

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function runChainDemo() {
  const out = document.getElementById("out-chain");
  out.textContent = "";

  const result = await delay(100, 10)
    .then((v) => {
      log(out, "step 1 got " + v);
      return v + 1;                       // 11
    })
    .then((v) => {
      log(out, "step 2 got " + v);
      throw new Error("boom at " + v);    // break the chain here
    })
    .then((v) => {
      log(out, "step 3 SKIPPED got " + v);
      return v;
    })
    .catch((err) => {
      log(out, "caught: " + err.message); // recovery
      return 100;                         // chain resumes with 100
    })
    .then((v) => {
      log(out, "after catch got " + v);   // 100
      return v;
    });

  log(out, "final result = " + result);   // 100
}