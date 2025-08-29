document.addEventListener("DOMContentLoaded", function() {
    var s_bar = document.getElementById('search_input');
    var dssp = document.getElementsByClassName('divsp');
    var searchResultDiv = document.getElementById('search_result');

    // Hàm để lấy tham số từ URL
    function getUrlParameter(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    // Hàm thực hiện tìm kiếm
    function searchProduct(keyword) {
        keyword = keyword.trim(); // Loại bỏ khoảng trắng thừa

        var searchResults = [];
        for (var i = 0; i < dssp.length; i++) {
            var tensp = dssp[i].innerText.toUpperCase();
            if (tensp.includes(keyword.toUpperCase()) || keyword === '') {
                dssp[i].style.margin = '20px';
                dssp[i].style.display = 'block';
                searchResults.push(dssp[i].innerHTML);
            } else {
                dssp[i].style.display = 'none';
            }
        }

        // Hiển thị kết quả tìm kiếm trong div
        if (searchResults.length > 0) {
            searchResultDiv.innerHTML = '<br><strong>Kết quả tìm kiếm cho: </strong>' + keyword  ;
        } else {
            searchResultDiv.innerHTML = '<br><strong>Không có kết quả tìm kiếm cho: </strong>' + keyword ;
        }
    }

    // Lấy từ khóa từ URL khi trang được tải
    var searchKeyword = getUrlParameter('search');
    if (searchKeyword) {
        s_bar.value = searchKeyword;
        searchProduct(searchKeyword);
    }
    var newUrl = window.location.origin + window.location.pathname + '?search=' + encodeURIComponent(keyword);
    window.history.pushState({ path: newUrl }, '', newUrl);

    // Xử lý sự kiện khi người dùng submit form tìm kiếm
    var form = document.querySelector('form');
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Ngăn chặn hành vi mặc định của form (chuyển hướng trang)
        var keyword = s_bar.value;
        searchProduct(keyword);
    });
});
