$(document).ready(function () {
    // Select a greeting according to the visitor's local time.
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 17) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    $("#greeting").text(greeting);

    // Replace the greeting with a motivational quote.
    $("#changeGreeting").click(function () {
        $("#greeting").text("Great things take time. Keep learning!");
    });

    // Show or hide the welcome message.
    $("#toggleMessage").click(function () {
        $("#welcomeMessage").toggle();
    });

    // Display an alert when the greeting heading is clicked.
    $("#greeting").click(function () {
        alert("Welcome to our website!");
    });
});
