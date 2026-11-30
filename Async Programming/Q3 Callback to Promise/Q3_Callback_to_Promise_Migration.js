// Q3 - Bug Tracker: Callback to Promise Migration

// Promise-based replacement for the original callback function.
function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const apiFailed = Math.random() < 0.3; // Simulate a random API failure.

            if (apiFailed) {
                reject(new Error("Bug API request failed."));
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

// Fetch and display bugs in a table. Catch handles Promise rejection.
getBugs()
    .then((bugs) => {
        console.log("Bug list:");
        console.table(bugs.map((bug, index) => ({
            "S. No.": index + 1,
            "Bug": bug
        })));
    })
    .catch((error) => {
        console.error("Unable to fetch bugs:", error.message);
    });
