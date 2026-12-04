// Isi tahun di footer otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Kasih bayangan di navbar kalau halaman sudah di-scroll
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
