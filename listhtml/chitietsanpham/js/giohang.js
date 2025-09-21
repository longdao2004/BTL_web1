document.addEventListener("DOMContentLoaded", function () {
  var incrementButtons = document.getElementsByClassName("increment");
  var decrementButtons = document.getElementsByClassName("decrement");
  var removeButtons = document.getElementsByClassName("remove");

  for (var i = 0; i < incrementButtons.length; i++) {
    incrementButtons[i].addEventListener("click", incrementQuantity);
  }

  for (var i = 0; i < decrementButtons.length; i++) {
    decrementButtons[i].addEventListener("click", decrementQuantity);
  }

  for (var i = 0; i < removeButtons.length; i++) {
    removeButtons[i].addEventListener("click", removeItem);
  }
});

function incrementQuantity() {
  var item = this.parentNode.parentNode;
  var quantityInput = item.querySelector(".quantity");
  var quantity = parseInt(quantityInput.value);
  quantityInput.value = quantity + 1;
}

function decrementQuantity() {
  var item = this.parentNode.parentNode;
  var quantityInput = item.querySelector(".quantity");
  var quantity = parseInt(quantityInput.value);
  if (quantity > 0) {
    quantityInput.value = quantity - 1;
  }
}

function removeItem() {
  var item = this.parentNode;
  item.parentNode.removeChild(item);
}
