// Get current page URL
const current = window.location.pathname.split("/").pop();

// Select all nav links
const navLinks = document.querySelectorAll(".main-navbar .nav-link");

navLinks.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// cart functionality

fetch("../data/products.json")
    .then(res => res.json())
    .then(data => {
        let container = document.getElementById("productContainer");

        data.forEach(product => {
            container.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${product.image}" 
             class="card-img-top p-3"
             onclick="handleImageClick(${product.id})"
             style="cursor:pointer;">
        <div class="card-body text-center">
          <h6>${product.name}</h6>
          <h5 class="fw-bold">₹ ${product.price}</h5>
          <span class="badge bg-dark mb-3">${product.weight}</span>
          <button class="btn btn-primary w-100"
            onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
        });

    });

// Image anchor    
function handleImageClick(id) {

    if (id === 1) {   // Only first product
        localStorage.setItem("selectedProductId", id);
        window.location.href = "orderhistory.html";
    }
}

function addToCart(id) {
    fetch("../data/products.json")
        .then(res => res.json())
        .then(products => {
            let product = products.find(p => p.id === id);

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            let existing = cart.find(item => item.id === id);

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            window.location.href = "cart.html";
        });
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



