// Demo 7: cancel an in-flight request with AbortController.

let currentController = null;

function setupAbortDemo() {
  const startBtn = document.getElementById("btn-abort-start");
  const cancelBtn = document.getElementById("btn-abort-cancel");
  const out = document.getElementById("out-abort");

  startBtn.addEventListener("click", async () => {
    if (currentController) currentController.abort(); // only one at a time
    currentController = new AbortController();
    const { signal } = currentController;
    cancelBtn.disabled = false;
    out.textContent = "fetch started...\n";

    try {
      // httpbin waits 3 seconds before answering, long enough to cancel:
      const res = await fetch("https://httpbin.org/delay/3", { signal });
      const data = await res.json();
      out.textContent += "got response: url=" + data.url + "\n";
    } catch (err) {
      if (err.name === "AbortError") {
        out.textContent += "fetch was cancelled (AbortError)\n";
      } else {
        out.textContent += "fetch failed: " + err.message + "\n";
      }
    } finally {
      cancelBtn.disabled = true;
      if (currentController && currentController.signal === signal) {
        currentController = null;
      }
    }
  });

  cancelBtn.addEventListener("click", () => {
    if (currentController) {
      currentController.abort();
      out.textContent += "cancel clicked: abort() called\n";
    }
  });
}