$(document).ready(function () {
    // Store registered emails to demonstrate the uniqueness check.
    // In a real application, uniqueness must also be checked on the server.
    const registeredEmails = ["demo@example.com", "student@example.com"];

    $("#registrationForm").submit(function (event) {
        event.preventDefault();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const password = $("#password").val();

        let isValid = true;
        $("#message").text("").css("color", "");

        // Reset previous invalid borders before validating again.
        $("input").css("border", "1px solid #bbb");

        if (name === "") {
            $("#name").css("border", "2px solid red");
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email) ||
            registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            isValid = false;
        }

        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            isValid = false;
        }

        if (isValid) {
            $("#message").text("Registration successful!").css("color", "green");
        } else {
            $("#message").text("Please correct the highlighted fields.").css("color", "red");
        }
    });
});
