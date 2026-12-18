var cartCount = 0;
var cartText = document.getElementById("cartCount");
var toast = document.getElementById("toast");

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

var products = document.querySelectorAll(".product");
for (var i = 0; i < products.length; i++) {
  products[i].onclick = function () {
    cartCount = cartCount + 1;
    cartText.textContent = cartCount;
    this.classList.add("active");
    showToast("Додано до кошика: " + this.dataset.name);
  };
}

var menuBtn = document.getElementById("menuBtn");
var navlinks = document.getElementById("navlinks");
menuBtn.onclick = function () {
  navlinks.classList.toggle("open");
};

var links = navlinks.querySelectorAll("a");
for (var j = 0; j < links.length; j++) {
  links[j].onclick = function () {
    navlinks.classList.remove("open");
  };
}

var signupBtn = document.getElementById("signupBtn");
var emailInput = document.getElementById("email");
signupBtn.onclick = function () {
  var email = emailInput.value;
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    showToast("Введи правильну пошту");
  } else {
    showToast("Дякуємо за підписку!");
    emailInput.value = "";
  }
};