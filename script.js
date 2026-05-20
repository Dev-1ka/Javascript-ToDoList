
 $(document).ready(function () {

    $("#accordion").accordion({
        collapsible: true,
        heightStyle: "content"
    });

    $("#fbDate").datepicker({
        dateFormat: "dd-mm-yy"
    });

    let feedbackList = [];

    $("#feedbackForm").submit(function (e) {
        e.preventDefault();

        const feedbackData = {
            name: $("#fbName").val(),
            gender: $("input[name='gender']:checked").val(),
            date: $("#fbDate").val(),
            message: $("#fbMsg").val()
        };

        feedbackList.push(feedbackData);

        alert("Feedback stored successfully!");
        this.reset();
    });

    $("#showFeedbacks").click(function () {
        $("#feedbackOutput").text(JSON.stringify(feedbackList, null, 2));
    });

});


