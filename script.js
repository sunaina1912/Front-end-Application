// let count = 0;
// let cartNumber = document.getElementById("cart");
// function inc() {
//   count += 1;
//   cartNumber.textContent = count;
//   console.log(count);
// }
// let addButtons = document.querySelectorAll(".add-button");
// addButtons.forEach((button) => {
//   button.addEventListener("click", inc);
// });

//cart panel open and close

let cartButton = document.getElementById("cart-button");
let cartPanel = document.getElementById("cart-panel");
let cartClose = document.getElementById("close-cart");

function openCart() {
  cartPanel.classList.add("open");
}
function closeCart() {
  cartPanel.classList.remove("open");
}
cartButton.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);

//Show added food names and price in cart

let count = 0;
let selectedItems = [];

let cartNumber = document.getElementById("cart");
let addButtons = document.querySelectorAll(".add-button");
let cartItemsContainer = document.getElementById("cart-items");
let cartMessage = document.getElementById("cart-message");

function addToCart(event) {
  let clickedButton = event.target;

  let foodName = clickedButton.dataset.name;
  let foodPrice = Number(clickedButton.dataset.price);

  let foodItem = {
    name: foodName,
    price: foodPrice,
  };
  selectedItems.push(foodItem);

  count += 1;
  cartNumber.textContent = count;

  displayCartItems();
}

function displayCartItems() {
  cartItemsContainer.innerHTML = "";
  selectedItems.forEach((food) => {
    cartItemsContainer.innerHTML =
      cartItemsContainer.innerHTML +
      `
        <div class="cart-item">
        <span>${food.name}</span>
        <span>Rs. ${food.price}</span>
        </div>
        `;
  });
  cartMessage.style.display = "none";
  calculateTotal();
}
addButtons.forEach((button) => {
  button.addEventListener("click", addToCart);
});

//calculating total price
let totalPrice = document.getElementById("total-price");
function calculateTotal() {
  let total = 0;
  selectedItems.forEach((food) => {
    total += food.price;
  });
  totalPrice.textContent = total;
  console.log(total);
}

//search items
let searchInput = document.querySelector(".search-input");
let menuItems = document.querySelectorAll(".menu-item,.restaurant-card");
searchInput.addEventListener("input", function () {
  let searchText = searchInput.value.toLowerCase();
  menuItems.forEach((menuItem) => {
    let menuText = menuItem.textContent.toLowerCase();
    if (menuText.includes(searchText)) {
      menuItem.style.display = "block";
    } else {
      menuItem.style.display = "none";
    }
  });
});
