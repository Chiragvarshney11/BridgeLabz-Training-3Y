$(document).ready(function () {
    // Click a question to show or hide only its answer.
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    // Change question color while the pointer is over it.
    $(".question").hover(
        function () { $(this).css("color", "#2767ad"); },
        function () { $(this).css("color", ""); }
    );

    // Double-click any question to collapse every answer.
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // Focus highlights the parent FAQ item; blur restores its background.
    $(".answer input").focus(function () {
        $(this).closest(".faq-item").css("background-color", "#eaf2ff");
    });

    $(".answer input").blur(function () {
        $(this).closest(".faq-item").css("background-color", "");
    });
});
