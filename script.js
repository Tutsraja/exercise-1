
// User Registration

function registerUser(event) {
    event.preventDefault();

    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "index.html";
}

// User Login

function loginUser(event) {
    event.preventDefault();

    let user = JSON.parse(localStorage.getItem("user"));

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (user && user.email === email &&
        user.password === password) {

        localStorage.setItem("loggedIn", "true");

        alert("Login Successful!");

        window.location.href = "catalog.html";

    } else {
        alert("Invalid Email or Password!");
    }
}

// Add Products to Cart

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully!");
}

// Display Cart

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = document.getElementById("cartItems");

    let total = 0;

    if (!items) return;

    items.innerHTML = "";

    cart.forEach(function(product, index) {

        items.innerHTML += `
            <p>
                ${product.name} - ₹${product.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;

        total += product.price;
    });

    document.getElementById("total").innerHTML =
        "Total Amount: ₹" + total;
}

// Remove Product

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Checkout

function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    displayCart();
}

// Logout

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";
}

// Display Cart Automatically

if (window.location.pathname.endsWith("cart.html")) {
    displayCart();
}
