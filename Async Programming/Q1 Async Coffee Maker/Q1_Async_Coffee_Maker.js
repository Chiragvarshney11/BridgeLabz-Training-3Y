// Q1 - The Startup Morning: Async Coffee Maker
// Each step returns a Promise and takes 1-2 seconds.

function randomDelay() {
    return Math.floor(Math.random() * 1000) + 1000;
}

function boilWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Failed to boil water.");
            } else {
                console.log("Water boiled.");
                resolve();
            }
        }, randomDelay());
    });
}

function brewCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Coffee brewing failed.");
            } else {
                console.log("Coffee brewed.");
                resolve();
            }
        }, randomDelay());
    });
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Could not pour the coffee.");
            } else {
                console.log("Coffee poured into the cup.");
                resolve();
            }
        }, randomDelay());
    });
}

// Promise chaining ensures that each step starts after the previous step succeeds.
boilWater()
    .then(() => brewCoffee())
    .then(() => pourCoffee())
    .then(() => {
        console.log("Coffee ready for the team!");
    })
    .catch((error) => {
        console.error("Coffee process failed:", error);
    });
