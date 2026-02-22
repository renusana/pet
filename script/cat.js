// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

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

