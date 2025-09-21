var imageList = {
  "sanphamchitiet1.html": [
    "img/sanpham1/1.png",
    "img/sanpham1/2.png",
    "img/sanpham1/3.png",
    "img/sanpham1/4.png",
    "img/sanpham1/5.png",
    "img/sanpham1/6.png",
    "img/sanpham1/7.png",
    "img/sanpham1/8.png",
  ],
  "sanphamchitiet2.html": [
    "img/sanpham2/1.png",
    "img/sanpham2/2.png",
    "img/sanpham2/3.png",
    "img/sanpham2/4.png",
    "img/sanpham2/5.png",
    "img/sanpham2/6.png",
    "img/sanpham2/7.png",
    "img/sanpham2/8.png",
  ],
  "sanphamchitiet3.html": [
    "img/sanpham3/1.png",
    "img/sanpham3/2.png",
    "img/sanpham3/3.png",
    "img/sanpham3/4.png",
    "img/sanpham3/5.png",
    "img/sanpham3/6.png",
    "img/sanpham3/7.png",
    "img/sanpham3/8.png",
  ],
  "sanphamchitiet4.html": [
    "img/sanpham4/1.png",
    "img/sanpham4/2.png",
    "img/sanpham4/3.png",
    "img/sanpham4/4.png",
    "img/sanpham4/5.png",
    "img/sanpham4/6.png",
    "img/sanpham4/7.png",
    "img/sanpham4/8.png",
  ],
  "sanphamchitiet5.html": [
    "img/sanpham5/1.png",
    "img/sanpham5/2.png",
    "img/sanpham5/3.png",
    "img/sanpham5/4.png",
    "img/sanpham5/5.png",
    "img/sanpham5/6.png",
    "img/sanpham5/7.png",
    "img/sanpham5/8.png",
  ],
  "sanphamchitiet6.html": [
    "img/sanpham6/1.png",
    "img/sanpham6/2.png",
    "img/sanpham6/3.png",
    "img/sanpham6/4.png",
    "img/sanpham6/5.png",
    "img/sanpham6/6.png",
    "img/sanpham6/7.png",
    "img/sanpham6/8.png",
  ],
  "sanphamchitiet7.html": [
    "img/sanpham7/1.png",
    "img/sanpham7/2.png",
    "img/sanpham7/3.png",
    "img/sanpham7/4.png",
    "img/sanpham7/5.png",
    "img/sanpham7/6.png",
    "img/sanpham7/7.png",
    "img/sanpham7/8.png",
  ],
  "sanphamchitiet8.html": [
    "img/sanpham8/1.png",
    "img/sanpham8/2.png",
    "img/sanpham8/3.png",
    "img/sanpham8/4.png",
    "img/sanpham8/5.png",
    "img/sanpham8/6.png",
    "img/sanpham8/7.png",
    "img/sanpham8/8.png",
  ],
  "sanphamchitiet9.html": [
    "img/sanpham9/1.png",
    "img/sanpham9/2.png",
    "img/sanpham9/3.png",
    "img/sanpham9/4.png",
    "img/sanpham9/5.png",
    "img/sanpham9/6.png",
    "img/sanpham9/7.png",
    "img/sanpham9/8.png",
  ],
};

var currentPage = window.location.href.split("/").pop(); // Lấy URL của trang HTML hiện tại
var imageElement = document.getElementById("image");
var previousBtn = document.querySelector(".previous-btn");
var nextBtn = document.querySelector(".next-btn");

var currentImageList = imageList[currentPage]; // Lấy danh sách ảnh tương ứng với trang HTML hiện tại

var currentIndex = 0;

previousBtn.addEventListener("click", function () {
  currentIndex =
    (currentIndex - 1 + currentImageList.length) % currentImageList.length;
  imageElement.src = currentImageList[currentIndex];
});

nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % currentImageList.length;
  imageElement.src = currentImageList[currentIndex];
});
