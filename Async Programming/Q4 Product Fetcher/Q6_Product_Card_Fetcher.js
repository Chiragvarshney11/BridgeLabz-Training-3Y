// Q6 - E-Commerce Dashboard: Product Card Fetcher
// Fetches products from the Fake Store API and logs the required fields.

async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        // fetch() does not reject automatically for HTTP error status codes.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const products = await response.json();

        products.forEach((product) => {
            console.log("Product:", product.title);
            console.log("Price: $" + product.price);
            console.log("Image:", product.image);
            console.log("------------------------------");
        });
    } catch (error) {
        console.error("Failed to load products. Please try again.");
    }
}

fetchProducts();

// Run with a modern Node.js version that supports fetch, or in a browser console.
// Internet access is required because product data comes from the external API.
