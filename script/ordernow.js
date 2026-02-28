// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// order now functionality
window.onload = function () {

    let finalOrder = JSON.parse(localStorage.getItem("finalOrder"));

    if (!finalOrder) return;

    document.querySelector(".bill-name").innerText = finalOrder.customer.name;
    document.querySelector(".bill-address").innerText = finalOrder.customer.address;
    document.querySelector(".bill-phone").innerText = finalOrder.customer.phone;
    document.querySelector(".bill-email").innerText = finalOrder.customer.email;

    // Optional: clear cart after order success
    localStorage.removeItem("cart");
};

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

