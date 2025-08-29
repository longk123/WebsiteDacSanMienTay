var menubars=document.getElementById("menubars");
var databox = document.getElementsByClassName("group-box")[0]; // Lấy phần tử đầu tiên có class "group-box"
var isMenuVisible = true;

menubars.addEventListener("click", function() {
    if (!isMenuVisible) {
        databox.style.display = "none"; // Ẩn phần tử khi được click
        isMenuVisible = true; // Đặt trạng thái hiển thị là true
    } else {
        databox.style.display = "block"; // Hiển thị phần tử khi được click
        isMenuVisible = false; // Đặt trạng thái hiển thị là false
    }
}); 
