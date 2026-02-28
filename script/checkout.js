// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// Order summary functionality

let basePrice = 1899;
let shipping = 99;
let discount = 0;

function calculateTotal() {
    let total = basePrice + shipping - discount;
    document.getElementById("total").innerText = total;
}

function applyCoupon() {
    let code = document.getElementById("couponInput").value;

    if (code === "SAVE100") {
        discount = 100;
        alert("Coupon Applied! ₹100 Discount");
    } else {
        discount = 0;
        alert("Invalid Coupon");
    }

    calculateTotal();
}

calculateTotal();

// ================= ORDER NOW VALIDATION =================

const form = document.getElementById("checkoutForm");
const orderBtn = document.getElementById("orderNowBtn");

orderBtn.addEventListener("click", function () {

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
    } else {
        alert("Order Placed Successfully ✅");

        // Navigate after 1 second
        setTimeout(() => {
            window.location.href = "ordernow.html";
        }, 1000);
    }

});

// order summary dynamic
window.onload = function () {

    let orderData = JSON.parse(localStorage.getItem("orderData"));

    if (!orderData) return;

    let container = document.querySelector(".order-summary");

    let itemsHTML = "";

    orderData.items.forEach(item => {
        itemsHTML += `
            <div class="d-flex align-items-center mb-3">
                <img src="${item.image}" width="70" class="me-3">
                <div>
                    <strong>${item.name}</strong><br>
                    ₹ ${item.price} x ${item.quantity}
                </div>
            </div>
        `;
    });

    container.insertAdjacentHTML("afterbegin", itemsHTML);

    document.getElementById("subtotal").innerText = orderData.subtotal;
    document.getElementById("shipping").innerText = orderData.shipping;
    document.getElementById("total").innerText = orderData.total;
};

// place order
document.getElementById("orderNowBtn").addEventListener("click", placeOrder);

function placeOrder() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    let orderData = JSON.parse(localStorage.getItem("orderData"));

    if (!orderData) {
        alert("No order data found!");
        return;
    }

    orderData.customer = {
        name: name,
        address: address,
        phone: phone,
        email: email
    };

    localStorage.setItem("finalOrder", JSON.stringify(orderData));

    window.location.href = "ordernow.html";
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

