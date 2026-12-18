let productContainer = document.getElementById("productContainer");
let cartItems = document.getElementById("cartItems");
let cartCount = document.getElementById("cartCount");
let cartTotal = document.getElementById("cartTotal");
let searchInputs = document.getElementById("SearchInputs");


// CREATING OBJECTS

let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 49.99,
    originalprice: 69.99,
    image: "alexunder-hess-bWZAPKm0zZE-unsplash.jpg",
    rating: 4.8,
    reviews: 1200,
    category: "Electronics",
  },

  {
    id: 2,
    name: "Smart Watch",
    price: 79.99,
    originalprice: 85.99,
    image: "pratik-prasad-FPEBZJLD8Rs-unsplash.jpg",
    rating: 4.7,
    reviews: 980,
    category: "Electronics",
  },

  {
    id: 3,
    name: "Sneakers",
    price: 59.99,
    originalprice: 68.99,
    image: "piyush-haswani-asD3pM3lSkA-unsplash.jpg",
    rating: 4.6,
    reviews: 750,
    category: "Fashion",
  },

  {
    id: 4,
    name: "Travel Backpack",
    price: 39.99,
    originalprice: 50,
    image: "wiser-by-the-mile-3o-X8WJOP5E-unsplash.jpg",
    rating: 4.8,
    reviews: 610,
    category: "Accessories",
  },
];
function displayProducts(productsToDisplay) {
  productContainer.innerHTML = "";
  productsToDisplay.forEach(function (product) {
  productContainer.innerHTML += `
  <div class="product_card">
  <img src=${product.image} alt=${product.name}>
  <h3><strong>${product.name}</strong></h3>
  <p><strong>$${product.price}</strong>
  <del class="original_price">$${product.originalprice}</del></p>
  <P>⭐ ${product.rating} (${product.reviews} reviews)</p>
  <button class="add_to_cart" data-id="${product.id}">Add to cart</button>
  
  
  </div>
  
  
  `;
});
}
displayProducts(products)

let addToCartButtons = document.querySelectorAll(".add_to_cart");
addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    let productId = Number(button.dataset.id);
    let selectedProduct = products.find(function (product) {
      return product.id === productId;
    });
    let existingProduct = cart.find(function (item) {
      return item.id === selectedProduct.id;
    });

    // ASSING THE SELECTED PRODUCT TO CART HEREE
    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        id: selectedProduct.id,
        name: selectedProduct.name,
        image: selectedProduct.image,
        price: selectedProduct.price,
        quantity: 1,
      });
    }

    updateCartCount();
    updateCartTotal();

    displayCart()
    
  });
});

let cart = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "alexunder-hess-bWZAPKm0zZE-unsplash.jpg",
    price: 49.99,
    quantity: 1,
  },

  {
    id: 2,
    name: "Smart Watch",
    image: "pratik-prasad-FPEBZJLD8Rs-unsplash.jpg",
    price: 79.99,
    quantity: 1,
  },
];

function displayCart() {
  cartItems.innerHTML = "";
cart.forEach((product) => {
  cartItems.innerHTML += `
    <div class="cart_product">
      <div class="cart_image">
      <img src="${product.image}" alt="${product.name}"></div>
      <div class="cart_details">
      <h4>${product.name}</h4>
      <p><strong>$${product.price}</strong></p>
      <div class="quantity_controls">
      <button class="decrease_quantity" data-id="${product.id}">-</button>
      <span>${product.quantity}</span>
      <button class="increase_quantity" data-id="${product.id}">+</button>
      </div>
      </div>
      <button class="delete_btn" data-id="${product.id}"><img src="icons8-delete-32.png" alt="Delete"></button>
      
      </div>
  `;
});

let increaseButtons = cartItems.querySelectorAll(".increase_quantity");
increaseButtons.forEach(function(button) {

  button.addEventListener("click", function() {
    let productId = Number(button.dataset.id)
    let selectedProduct = cart.find(function(product) {
      return product.id === productId;
    })
    selectedProduct.quantity++;
    updateCartCount()
    updateCartTotal()
    displayCart()
  });
  });

  let decreaseButtons = cartItems.querySelectorAll(".decrease_quantity");

decreaseButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    let productId = Number(button.dataset.id);

    let selectedProduct = cart.find(function(product) {
      return product.id === productId;
    });

    if (selectedProduct.quantity > 1) {
      selectedProduct.quantity--;
    }

    updateCartCount();
    updateCartTotal();
    displayCart();

  });

});
}
displayCart()




// DELETE BUTTON EVENT LISTENER

cartItems.addEventListener("click", function(event) {

  let deleteButton = event.target.closest(".delete_btn");

  if (!deleteButton) return;

  let productId = Number(deleteButton.dataset.id);

  let productIndex = cart.findIndex(function(product) {
    return product.id === productId;
  });

  if (productIndex !== -1) {
    cart.splice(productIndex, 1);
  }

  displayCart();
  updateCartCount();
  updateCartTotal();

});

searchInputs.addEventListener("input", function() {

  let searchTerm = searchInputs.value.toLowerCase().trim();

  let filteredProducts = products.filter(function(product) {

    return product.name.toLowerCase().includes(searchTerm);

  });

  displayProducts(filteredProducts);

});

function updateCartCount() {
  let totalItems = cart.reduce(function (total, product) {
    return total + product.quantity;
  }, 0);
  cartCount.textContent = totalItems;
}
function updateCartTotal() {
  let totalPrice = cart.reduce(function (total, product) {
    return total + product.price * product.quantity;
  }, 0);
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
}
updateCartCount();
updateCartTotal();
