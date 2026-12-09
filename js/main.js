// Wiring: connect each demo to its button, run tests on load.

document.getElementById("btn-event-loop").addEventListener("click", runEventLoopDemo);
document.getElementById("btn-microtasks").addEventListener("click", runMicrotasksDemo);
document.getElementById("btn-chain").addEventListener("click", runChainDemo);
document.getElementById("btn-errors").addEventListener("click", runErrorsDemo);
setupDebounceDemo();
setupThrottleDemo();
setupAbortDemo();
runTests();