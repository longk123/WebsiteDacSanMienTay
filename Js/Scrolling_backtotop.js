window.onscroll = function () { scrollFunction() };

function scrollFunction() {
  if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 40) {
    document.getElementById("back-to-top").style.display = "block";
  } else {
    document.getElementById("back-to-top").style.display = "none";
  }
  var header = document.getElementById("stickynav");
  if (window.scrollY > 225) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
function topFunction() {
  window.scrollTo({ top: 0.5, behavior: 'smooth' });
}