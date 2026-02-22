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
