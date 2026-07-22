// Cart Count
let count = Number(localStorage.getItem("cartCount")) || 0;

// Cart Array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Navbar Count
const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.textContent = count;
}

// Add To Cart Buttons
const buttons = document.querySelectorAll(".buy-btn");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const product = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        count++;

        localStorage.setItem("cartCount", count);

        if (cartCount) {
            cartCount.textContent = count;
        }

        alert(product.name + " Added to Cart!");

    });

});

// Search Products

const searchBox = document.getElementById("search-box");
const productCards = document.querySelectorAll(".product-card");

if (searchBox) {

    searchBox.addEventListener("keyup", () => {

        let value = searchBox.value.toLowerCase();

        productCards.forEach(card => {

            let productName = card.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        productCards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// ===============================
// Contact Form Validation
// ===============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields!");
            return;

        }

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}


// ==============================
// Login Form Validation
// ==============================

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        // Local Storage se user data lo
        const user = JSON.parse(localStorage.getItem("user"));

        if (
            user &&
            user.email === username &&
            user.password === password
        ) {

            alert("Login Successful!");

            window.location.href = "../index.html";

        } else {

            alert("Invalid Email or Password!");

        }

    });

}

// Show / Hide Password

const showPassword = document.getElementById("show-password");
const passwordInput = document.getElementById("password");

if (showPassword && passwordInput) {

    showPassword.addEventListener("change", function () {

        if (this.checked) {
            passwordInput.type = "text";
        } else {
            passwordInput.type = "password";
        }

    });

}

// ==========================
// Signup Form
// ==========================

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("signup-name").value.trim();

        const email = document.getElementById("signup-email").value.trim();

        const password = document.getElementById("signup-password").value;

        const confirm = document.getElementById("confirm-password").value;

        if(password !== confirm){

            alert("Passwords do not match!");

            return;

        }

        const user = {

            name:name,

            email:email,

            password:password

        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful!");

        window.location.href="login.html";

    });

}

// ==============================
// Welcome User
// ==============================

const welcomeUser = document.getElementById("welcome-user");

const loggedUser = JSON.parse(localStorage.getItem("user"));

if (welcomeUser && loggedUser) {

    welcomeUser.textContent = "Welcome, " + loggedUser.name;

}

// ==============================
// Logout
// ==============================

const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("user");

        alert("Logged Out Successfully!");

        window.location.href = "client/pages/login.html";

    });

}