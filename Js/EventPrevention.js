document.addEventListener("DOMContentLoaded", function() {
    var form = document.querySelector('form');
    var searchInput = document.getElementById('search_input');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Ngăn chặn hành vi mặc định của form (chuyển hướng trang)

        var keyword = searchInput.value.trim();
        if (keyword !== '') {
            // Điều hướng đến trang tìm kiếm và truyền từ khóa qua tham số 'search'
            window.location.href = 'timkiem.html?search=' + encodeURIComponent(keyword);
        }
    });
});