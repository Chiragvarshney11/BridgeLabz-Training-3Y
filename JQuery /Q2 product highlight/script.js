$(document).ready(function () {
    // Clicking a product highlights it. Clicking again removes the highlight.
    $(".product").click(function (event) {
        if ($(event.target).hasClass("favorite")) return;

        $(this).toggleClass("selected");

        // Read the stock status from the data-stock attribute.
        if ($(this).attr("data-stock") === "out") {
            alert("This product is currently out of stock.");
        }
    });

    // Hovering reveals the product's extra details.
    $(".product").hover(
        function () {
            $(this).find(".details").stop(true, true).slideDown(150);
            $(this).find(".details").text($(this).data("details"));
        },
        function () {
            $(this).find(".details").stop(true, true).slideUp(150);
        }
    );

    // Favorite icon toggles its selected class independently.
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        $(this).text($(this).hasClass("selected") ? "♥" : "♡");
    });
});
