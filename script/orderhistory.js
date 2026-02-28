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

// Navigate to cart page
let productId = localStorage.getItem("selectedProductId");

if (productId) {
    // After 2 seconds move to cart page
    setTimeout(() => {
        window.location.href = "cart.html";
    }, 10000);
}

function addToCart() {

    const product = {
        id: 1,
        name: "Chickpea & Sweet Potato",
        price: 499,
        image: "../images/dogfood1.png",
        weight: "2 Kg"
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";
}

// Order rating functionality
document.addEventListener("DOMContentLoaded", initRatingSection);

// Main initializer
function initRatingSection() {
    const ratingData = getRatingData();
    renderRatingSection(ratingData);
}

// Get rating data
function getRatingData() {
    return {
        average: 4.8,
        totalReviews: 345,
        stars: {
            5: 90,
            4: 75,
            3: 55,
            2: 35,
            1: 20
        }
    };
}

// Render full rating layout (ONLY ONE TIME DEFINED)
function renderRatingSection(data) {
    const ratingContainer = document.getElementById("ratingSection");
    if (!ratingContainer) return;

    ratingContainer.innerHTML = `
        <div class="p-4 bg-light rounded shadow">
            <h2 class="text-success fw-bold mb-4">Review</h2>

            <div class="row align-items-center">
                ${renderLeftSide(data)}
                ${renderRightSide(data.stars)}
            </div>
        </div>
    `;

    // Animate after rendering
    animateProgressBars();
}

// Left Side
function renderLeftSide(data) {
    return `
        <div class="col-md-4 text-center border-end">
            <div class="display-4 text-success">★</div>
            <h1 class="fw-bold text-success">${data.average}</h1>
            <p class="text-success">(${data.totalReviews} Reviews)</p>
        </div>
    `;
}

// Right Side
function renderRightSide(stars) {
    return `
        <div class="col-md-8 mt-4 mt-md-0">
            ${generateProgressBars(stars)}
        </div>
    `;
}

// Generate Progress Bars
function generateProgressBars(stars) {
    let html = "";

    for (let i = 5; i >= 1; i--) {
        html += `
            <div class="d-flex align-items-center mb-3">
                <div style="width: 70px;">${i} Star</div>
                <div class="progress flex-grow-1 mx-3" style="height: 15px;">
                    <div class="progress-bar bg-success rating-bar"
                         role="progressbar"
                         data-width="${stars[i]}"
                         style="width: 0%">
                    </div>
                </div>
            </div>
        `;
    }

    return html;
}

// Animate progress bars
function animateProgressBars() {
    const bars = document.querySelectorAll(".rating-bar");

    bars.forEach(bar => {
        const targetWidth = bar.getAttribute("data-width");

        setTimeout(() => {
            bar.style.transition = "width 1.5s ease-in-out";
            bar.style.width = targetWidth + "%";
        }, 200);
    });
}



