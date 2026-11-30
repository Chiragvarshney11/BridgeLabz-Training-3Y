// Q2 - Task Scheduler: Micro vs Macro Challenge

console.log("Start");

// setTimeout callback is queued as a macrotask.
setTimeout(() => {
    console.log("setTimeout callback (macrotask)");
}, 0);

// Promise.then callback is queued as a microtask.
Promise.resolve().then(() => {
    console.log("Promise callback (microtask)");
});

console.log("Synchronous log");
console.log("End");

// Expected output:
// Start
// Synchronous log
// End
// Promise callback (microtask)
// setTimeout callback (macrotask)
//
// Explanation:
// JavaScript first completes all synchronous code in the current call stack.
// After the stack becomes empty, the event loop processes the microtask queue.
// Only after the microtasks are completed does it process the macrotask queue.
// Therefore, the Promise callback runs before the setTimeout callback.
