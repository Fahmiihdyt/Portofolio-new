// tahun di footer
document.getElementById("year").textContent = new Date().getFullYear();

// klik gambar untuk memperbesar
var box = document.createElement("div");
box.className = "lightbox";
var big = document.createElement("img");
box.appendChild(big);
document.body.appendChild(box);

document.querySelectorAll("img.zoom").forEach(function (img) {
  img.addEventListener("click", function () {
    big.src = img.src;
    big.alt = img.alt;
    box.classList.add("open");
  });
});

box.addEventListener("click", function () {
  box.classList.remove("open");
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") box.classList.remove("open");
});
