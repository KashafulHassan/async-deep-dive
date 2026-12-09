# Async JavaScript and Rendering Deep Dive

Seven small demos that make the JavaScript event loop visible, with self-tests
that prove each behavior on the page.

## Demos

1. Event loop ordering: sync code, then microtasks, then macrotasks.
2. Microtasks vs macrotasks: the microtask queue fully drains before one timer runs.
3. Promise chaining: values flow down, catch recovers, the chain resumes.
4. async/await error handling: try/catch around await, finally, .catch().
5. Debouncing: one call only after 400ms of silence.
6. Throttling: at most one call per 500ms.
7. Request cancellation: AbortController rejects an in-flight fetch with AbortError.

## Run

npx serve .
# open the printed URL

Tests run automatically at the bottom of the page and print PASS/FAIL per claim.

## Color system

Red Chunks #F03926, Snowy White #FFFFFF, Yellow Hunt #E9FF00, ink #1A1A1A.