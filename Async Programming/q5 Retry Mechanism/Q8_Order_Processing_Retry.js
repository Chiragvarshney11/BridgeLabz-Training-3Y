// Q8 - Order Processing Flow: Async Retry Mechanism

// Simulates an order API that fails 50% of the time.
function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                reject(new Error("Order submission failed."));
            } else {
                resolve("Order submitted successfully.");
            }
        }, 1000);
    });
}

async function processOrder() {
    // Make a maximum of 3 attempts.
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const result = await submitOrder();
            console.log(`Attempt ${attempt}: Success`);
            console.log(result);
            return; // Stop retrying after success.
        } catch (error) {
            console.log(`Attempt ${attempt}: Failed`);
        }
    }

    // Reached only when all three attempts have failed.
    throw new Error("Order could not be processed");
}

async function startOrderProcessing() {
    try {
        await processOrder();
    } catch (error) {
        console.error(error.message);
    }
}

startOrderProcessing();
