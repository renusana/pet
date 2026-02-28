// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// Form validation for login form
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!loginForm.checkValidity()) {
        e.stopPropagation();
        loginForm.classList.add('was-validated');
    } else {
        alert(`Logged in with Email: ${document.getElementById('email').value}`);
        loginForm.reset();
        loginForm.classList.remove('was-validated');
    }
});

// Forgot Password link
document.getElementById('forgotPassword').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Redirecting to password recovery page...');
});

// create an account
document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const successDiv = document.getElementById('signupSuccess');

    if (firstName && lastName && email && password) {
        // Show success message
        successDiv.textContent = `Account Created Successfully! Welcome, ${firstName} ${lastName}.`;
        successDiv.classList.remove('d-none');

        // Optionally hide after 3 seconds
        setTimeout(() => {
            successDiv.classList.add('d-none');
            // Close modal
            const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
            signupModal.hide();
            this.reset();
        }, 3000);

    } else {
        alert('Please fill all fields.');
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

