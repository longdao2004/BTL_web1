document.addEventListener("DOMContentLoaded", function () {
  var sizeOptions = document.querySelectorAll(
    '.size-option input[type="radio"]'
  );

  // Lắng nghe sự kiện khi chọn size
  sizeOptions.forEach(function (option) {
    option.addEventListener("change", function () {
      var selectedSize = this.value;
      console.log("Bạn đã chọn size: EU " + selectedSize);
      // Thực hiện các hành động khác dựa trên size đã chọn
    });
  });
});
