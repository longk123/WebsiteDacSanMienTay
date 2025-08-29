$(document).ready(function() {
  // Hàm để cập nhật hiển thị của bình luận từ Local Storage
  function updateCommentsDisplay() {
    // Xóa bỏ nội dung trong phần hiển thị bình luận trên trang web
    $('#comments').empty();

    // Lấy danh sách bình luận từ Local Storage hoặc một mảng trống nếu chưa có dữ liệu
    var storedComments = JSON.parse(localStorage.getItem('comments')) || [];
    
    // Hiển thị mỗi bình luận từ danh sách lên trang web
    storedComments.forEach(function(comment) {
      // Thêm từng bình luận vào phần hiển thị bình luận trên trang web
      $('#comments').append('<div><img src="CSDLfake/avatar.png" alt="Avatar"><strong>' + comment.name + ':</strong> <br>' + comment.content + '</div>');
    });
  }

  // Gọi hàm updateCommentsDisplay() để hiển thị bình luận khi trang web được tải
  updateCommentsDisplay();

  // Sự kiện khi người dùng nhấn nút "Bình luận"
  $('#submitcmt').click(function(event) {
    event.preventDefault(); 
  
  // Ngăn chặn việc gửi form một cách thông thường

    // Lấy giá trị nhập vào từ người dùng (tên và nội dung bình luận)
    var name = $('input[name="name"]').val().trim();
    var comment = $('textarea[name="comment"]').val().trim();

    var nameRegex = /^.{5,}$/; // Regular expression kiểm tra tên
    var commentRegex = /^.{10,}$/; // Regular expression kiểm tra nội dung bình luận

    // Kiểm tra xem dữ liệu nhập vào có hợp lệ không
    if (!nameRegex.test(name)) {
      alert("Tên phải có ít nhất 5 ký tự");
    } else if (!commentRegex.test(comment)) {
      alert("Nội dung bình luận quá ngắn, tối thiểu 10 ký tự!");
    } else {
      // Tạo một đối tượng mới cho bình luận
      var newComment = {
        name: name,
        content: comment
      };

      // Lấy danh sách bình luận từ Local Storage hoặc một mảng trống nếu chưa có dữ liệu
      var storedComments = JSON.parse(localStorage.getItem('comments')) || [];

      // Thêm bình luận mới vào danh sách
      storedComments.push(newComment);

      // Lưu danh sách bình luận mới vào Local Storage
      localStorage.setItem('comments', JSON.stringify(storedComments));

      // Cập nhật hiển thị bình luận trên trang web
      updateCommentsDisplay();

      // Xóa nội dung trong form sau khi bình luận được thêm vào
      $('input[name="name"]').val('');
      $('textarea[name="comment"]').val('');
      // Dùng lệnh này để xóa local storage localStorage.removeItem('comments');
    }
  });
})
