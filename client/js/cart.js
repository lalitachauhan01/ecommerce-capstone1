// Local Storage se cart data lo
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// HTML Elements
const cartItems = document.getElementById("cart-items");
const totalText = document.querySelector(".cart-page h2");
const clearBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout-btn");

// Cart show function
function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>No Products Added Yet.</p>";
        totalText.textContent = "Total : ₹0";
        return;
    }

    cart.forEach((product, index) => {

        total += product.price;

    cartItems.innerHTML += `
            <div class="cart-card">

                <h3>${product.name}</h3>

                <p>Price : ₹${product.price}</p>

                <button class="remove-btn" onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    totalText.textContent = "Total : ₹" + total;
}

// Remove Item Function
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    localStorage.setItem("cartCount", cart.length);

    displayCart();
}

// Clear Cart
clearBtn.addEventListener("click", () => {

    localStorage.removeItem("cart");

    localStorage.setItem("cartCount", 0);

    cart = [];

    displayCart();

    alert("Cart Cleared Successfully!");

});


checkoutBtn.addEventListener("click", () => {

    if(cart.length === 0){
        alert("Your Cart is Empty!");
        return;
    }

    alert("Order Placed Successfully! 🎉");

    localStorage.removeItem("cart");
    localStorage.setItem("cartCount", 0);

    cart = [];

// Page Load
    displayCart();
});