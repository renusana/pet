// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// Cart Page Dynamic Version

let shipping = 99;
let discount = 0;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load Cart
function loadCart() {
    let table = document.getElementById("cartTable");
    let subtotal = 0;

    table.innerHTML = "";

    if (cart.length === 0) {
        table.innerHTML = "<tr><td colspan='5' class='text-center'>Cart is Empty</td></tr>";
        document.getElementById("cartSubtotal").innerText = 0;
        document.getElementById("total").innerText = 0;
        return;
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        table.innerHTML += `
            <tr>
                <td>
                    <button class="btn btn-sm btn-danger"
                        onclick="removeItem(${index})">
                        <i class="bi bi-x"></i>
                    </button>
                </td>
                <td>${item.name}</td>
                <td>₹ ${item.price}</td>
                <td>
                    <button class="btn btn-outline-secondary btn-sm"
                        onclick="changeQty(${index}, -1)">-</button>
                    ${item.qty}
                    <button class="btn btn-outline-secondary btn-sm"
                        onclick="changeQty(${index}, 1)">+</button>
                </td>
                <td>₹ ${itemTotal}</td>
            </tr>
        `;
    });

    document.getElementById("cartSubtotal").innerText = subtotal;

    let total = subtotal + shipping - discount;
    document.getElementById("total").innerText = total;

    updateProgress(total);
}


// Change Quantity
function changeQty(index, value) {

    cart[index].qty += value;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}


// Remove Item
function removeItem(index) {

    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}


// Apply Coupon
function applyCoupon() {

    let code = document.getElementById("coupon").value;

    if (code === "SAVE100") {
        discount = 100;
        alert("Coupon Applied! ₹100 Discount");
    } else {
        discount = 0;
        alert("Invalid Coupon");
    }

    loadCart();
}


// Progress Bar
function updateProgress(total) {

    let target = 2000;
    let percent = (total / target) * 100;

    if (percent > 100) percent = 100;

    document.getElementById("progressBar").style.width = percent + "%";
}


// Initialize
loadCart();

// Checkout functionality
function proceedToCheckout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let shipping = subtotal > 2000 ? 0 : 99;
    let total = subtotal + shipping;

    let orderData = {
        items: cart,
        subtotal: subtotal,
        shipping: shipping,
        total: total
    };

    localStorage.setItem("orderData", JSON.stringify(orderData));

    window.location.href = "checkout.html";
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalQty = 0;
    cart.forEach(item => totalQty += item.qty);

    let badge = document.getElementById("cartCount");

    if (badge) {
        if (totalQty > 0) {
            badge.style.display = "inline-block";
            badge.innerText = totalQty;
        } else {
            badge.style.display = "none";
        }
    }
}

// Subscribe Functionality
document.getElementById("subscribeForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page reload

    let emailInput = document.getElementById("subscribeEmail");
    let message = document.getElementById("subscribeMessage");

    if (emailInput.value.trim() !== "") {
        message.classList.remove("d-none"); // Show success
        emailInput.value = ""; // Clear input

        // Hide message after 3 seconds
        setTimeout(() => {
            message.classList.add("d-none");
        }, 3000);
    }
});


// Search Functionality

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("navbarSearch");
    const productCards = document.querySelectorAll(".product-card");

    // Safety check (important for multiple pages)
    if (!searchInput) return;

    searchInput.addEventListener("keyup", function () {

        let filter = searchInput.value.toLowerCase();

        productCards.forEach(function (card) {

            let titleElement = card.querySelector(".product-title");

            if (!titleElement) return;

            let title = titleElement.innerText.toLowerCase();

            if (title.includes(filter)) {
                card.parentElement.style.display = "block";
            } else {
                card.parentElement.style.display = "none";
            }

        });

    });

});

document.addEventListener("DOMContentLoaded", function () {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContainer = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            cartContainer.innerHTML += `
                <div class="card mb-3 p-3 shadow-sm">
                    <div class="row align-items-center">
                        <div class="col-md-3">
                            <img src="${item.image}" class="img-fluid rounded">
                        </div>
                        <div class="col-md-6">
                            <h5>${item.name}</h5>
                            <p>Weight: ${item.weight}</p>
                            <p>Price: ₹${item.price}</p>
                        </div>
                    </div>
                </div>
            `;
        });
    }

});

