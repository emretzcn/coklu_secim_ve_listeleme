$(document).ready(function() {

    $("#addBtn").click(function() {
        $("#selectedList").empty(); // Önceki listeyi temizleyip güncel seçilenleri ekleyelim

        $(".items input[type='checkbox']:checked").each(function() {
            let value = $(this).val();
            let li = $("<li>").text(value);

            // Kaldır butonu ekle
            let removeBtn = $("<button>").addClass("remove-btn").text("❌").click(function() {
                li.fadeOut(300, function() {
                    $(this).remove();
                });
            });

            li.append(removeBtn);
            $("#selectedList").append(li.hide().fadeIn(400));
        });
    });

});
