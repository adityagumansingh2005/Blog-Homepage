const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const blogCards = document.querySelectorAll(".blog-card");

// Search functionality
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    blogCards.forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
});

// Category filter
categoryFilter.addEventListener("change", () => {
    const category = categoryFilter.value;

    blogCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");

        if (category === "all" || category === cardCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
