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

// Searcg + Sort functionality
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("navbarSearch");
    const sortOptions = document.querySelectorAll(".sort-option");
    const productContainer = document.getElementById("productContainer");

    let currentSearch = "";
    let currentSort = "";

    // =============================
    // SEARCH
    // =============================

    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            currentSearch = this.value.toLowerCase();
            applyFilterAndSort();
        });
    }

    // =============================
    // SORT
    // =============================

    sortOptions.forEach(option => {
        option.addEventListener("click", function () {
            currentSort = this.getAttribute("data-sort");
            applyFilterAndSort();
        });
    });

    // =============================
    // MAIN FUNCTION (Filter + Sort Together)
    // =============================

    function applyFilterAndSort() {

        let products = Array.from(productContainer.querySelectorAll(".col-md-4"));

        // FILTER
        products.forEach(product => {

            let title = product.querySelector(".product-title").innerText.toLowerCase();

            if (title.includes(currentSearch)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

        // SORT (only visible ones)
        let visibleProducts = products.filter(product => product.style.display !== "none");

        visibleProducts.sort((a, b) => {

            let priceA = getPrice(a);
            let priceB = getPrice(b);

            let ratingA = getRating(a);
            let ratingB = getRating(b);

            if (currentSort === "low-high") return priceA - priceB;
            if (currentSort === "high-low") return priceB - priceA;
            if (currentSort === "top-rated") return ratingB - ratingA;

            return 0;
        });

        // Re-append sorted visible products
        visibleProducts.forEach(product => {
            productContainer.appendChild(product);
        });
    }

    function getPrice(product) {
        const priceText = product.querySelector("h5").innerText;
        return parseInt(priceText.replace("₹", "").trim());
    }

    function getRating(product) {
        return product.querySelectorAll(".bi-star-fill").length;
    }

});



