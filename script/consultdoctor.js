// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});


// review card functionality
document.querySelectorAll(".review-card").forEach(card => {

    const likeBtn = card.querySelector(".like-btn");
    const dislikeBtn = card.querySelector(".dislike-btn");
    const likeCount = card.querySelector(".like-count");
    const dislikeCount = card.querySelector(".dislike-count");

    likeBtn.addEventListener("click", () => {
        likeCount.textContent = parseInt(likeCount.textContent) + 1;
    });

    dislikeBtn.addEventListener("click", () => {
        dislikeCount.textContent = parseInt(dislikeCount.textContent) + 1;
    });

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

// Check offers functions
function toggleOffers(event) {
    event.preventDefault(); // Prevent page reload

    let offerSection = document.getElementById("offerSection");

    if (offerSection.style.display === "none" || offerSection.style.display === "") {
        offerSection.style.display = "block";
    } else {
        offerSection.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("vetForm");

    form.addEventListener("submit", function (event) {

        event.preventDefault();
        event.stopPropagation();

        if (form.checkValidity()) {

            // Show success modal
            alert("✅ Appointment Booked Successfully!");

            form.reset();
            form.classList.remove("was-validated");

            // Close modal
            let modal = bootstrap.Modal.getInstance(document.getElementById('vetModal'));
            modal.hide();

        } else {
            form.classList.add("was-validated");
        }
    });

});
