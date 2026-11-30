$(document).ready(function () {
    const $courses = $(".course");

    // keyup filters the course list as the user types.
    $("#searchInput").keyup(function () {
        const searchText = $(this).val().toLowerCase();
        let matchCount = 0;

        $courses.each(function () {
            const originalText = $(this).text();
            const courseText = originalText.toLowerCase();

            if (courseText.includes(searchText)) {
                $(this).show();
                matchCount++;

                // Highlight the matched course text using jQuery's css().
                if (searchText.length > 0) {
                    $(this).css({
                        "background-color": "#fff1a8",
                        "font-weight": "bold"
                    });
                } else {
                    $(this).css({
                        "background-color": "",
                        "font-weight": ""
                    });
                }
            } else {
                $(this).hide();
                $(this).css({
                    "background-color": "",
                    "font-weight": ""
                });
            }
        });

        $("#resultCount").text("Matching courses: " + matchCount);
    });

    // Clear search restores every course and resets the count.
    $("#clearSearch").click(function () {
        $("#searchInput").val("");
        $courses.show().css({
            "background-color": "",
            "font-weight": ""
        });
        $("#resultCount").text("Showing " + $courses.length + " courses");
    });
});
