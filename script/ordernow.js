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
