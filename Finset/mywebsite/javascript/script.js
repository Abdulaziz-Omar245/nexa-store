const productContainer= document.getElementById("productContainer")
const searchInput = document.getElementById("searchInput")
const searchButton =  document.getElementById("searchButton")
const cartItems = document.getElementById("cartItems")
const cartCount=document.getElementById("cartCount")
const cartTotal= document.getElementById("cartTotal")


const products = [
    {
        id: 1,
        name: "LED Desk Lamp",
        price: 29.99,
        originalPrice: 35.99,
        category: "electronics",
        image: "aashish-chandra-LoD801xyx2A-unsplash.jpg"
    },

     {
        id: 2,
        name: "Portable Mini Projector",
        price: 89.99,
        originalPrice: 95.99,
        category: "electronics",
        image: "projector1-0VRMfiXG7Qk-unsplash.jpg"
    },

     {
        id: 3,
        name: "Ceramic Coffee Mug Set",
        price: 19.99,
        originalPrice: 24.99,
        category: "home",
        image: "diana-light-u_jt9A7FADk-unsplash.jpg"
    },


     {
        id: 4,
        name: "Leather Crossbody Bag",
        price: 54.99,
        originalPrice: 65.99,
        category: "fashion",
        image: "mostafa-mahmoudi-J4DnKxz_3sA-unsplash.jpg"
    },

     {
        id: 5,
        name: "Stainless Steel Water Bottle",
        price: 24.99,
        originalPrice: 35.99,
        category: "accessories",
        image: "joan-tran-reEySFadyJQ-unsplash.jpg"
    },

     {
        id: 6,
        name: "Wooden Desk Organizer",
        price: 32.99,
        originalPrice: 42.99,
        category: "home",
        image: "nikolay-mhzO-EX60w4-unsplash.jpg"
    },


]

function displayProducts(productsForDisplay) {
productContainer.innerHTML = "";
productsForDisplay.forEach(function(product) {
    productContainer.innerHTML += `
    <div class = "product_card">
    <img src = "${product.image}" alt = "${product.image}">
    <h3>${product.name}</h3>
    <P class="price">
    $${product.price}
     <del>$${product.originalPrice}</del></P>

     <button class="add_to_cart" data-id="${product.id}">Add to Cart</button>
     </div>
    
    `
})
}
displayProducts(products)

function searchProducts () {
    const searchTerm = searchInput.value.toLowerCase().trim()

    const filterdProducts = products.filter(function(product) {
        return product.name.toLowerCase().trim().includes(searchTerm)
    })

    displayProducts(filterdProducts)

}
searchButton.addEventListener("click", searchProducts)

productContainer.addEventListener("click",function(event) {
    if (event.target.classList.contains("add_to_cart")) {
        const productId = Number(event.target.dataset.id);
        const selectedProduct = products.find(function(product) {
            return product.id === productId
        })
        const existingProduct = cart.find(function(product) {
            return product.id === productId
        })
        if (existingProduct) {
            existingProduct.quantity++
        } else {
            cart.push({
                ...selectedProduct,
                quantity:1
            })
        }
        displayCart()
        updateCartCount()
        updateCarttotal()
    }

})

let cart = [];

function displayCart() {
    cartItems.innerHTML = "";

    cart.forEach(function(product) {
        cartItems.innerHTML += `
            <div class="cart_item">
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <p>Quantity: ${product.quantity}</p>
                <p>Subtotal: $${(product.price * product.quantity).toFixed(2)}</p>
                <div class = "quantity_controls">
                <button class = "increase_quantity" data-id = "${product.id}">+</button>
                <button class = "decrease_quantity" data-id = "${product.id}">-</button>
                
                </div>
            </div>
        `;
    });
}

cartItems.addEventListener("click", function(event) {
if (event.target.classList.contains("increase_quantity")) {
    const productid = Number(event.target.dataset.id)

    const selectedProduct = cart.find(function(product) {
        return product.id === productid
    })
    selectedProduct.quantity++;

    displayCart()
    updateCartCount()
    updateCarttotal()
}

// DECREASE QUANTITY
if(event.target.classList.contains("decrease_quantity")) {
    const productId = Number(event.target.dataset.id)
    const selectedProduct = cart.find(function(product) {
        return product.id === productId
    })
    selectedProduct.quantity--

    if (selectedProduct.quantity === 0) {
        cart = cart.filter(function(product) {
            return product.id !== productId
        })
    }
    displayCart()
    updateCartCount()
    updateCarttotal()
}
})

function updateCartCount() {
    const totalCount = cart.reduce(function(total, product) {
    return total + product.quantity
},0)

cartCount.textContent = totalCount

}

function updateCarttotal() {
    const cartTotalAmount = cart.reduce(function(total, product) {
        return total + (product.price * product.quantity)
    },0)
    
    cartTotal.textContent = cartTotalAmount.toFixed(2)
}