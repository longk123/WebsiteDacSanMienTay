let slideIndex = 1;
showSlides(slideIndex); // Hiển thị slide đầu tiên khi trang tải

function plusSlides(n) {
  showSlides(slideIndex += n); // Thay đổi slide khi bấm nút trước hoặc sau
}

function currentSlide(n) {
  showSlides(slideIndex = n); // Chuyển đến slide được chọn
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  
  // Kiểm tra giới hạn của slide
  if (n > slides.length) {
    slideIndex = 1;
  }    
  if (n < 1) {
    slideIndex = slides.length;
  }
  
  // Ẩn tất cả các slide và loại bỏ class active
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // Hiển thị slide và đánh dấu slide hiện tại là active
  slides[slideIndex - 1].style.display = "block";  
  dots[slideIndex - 1].className += " active";
}
