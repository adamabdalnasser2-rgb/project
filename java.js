
document.addEventListener("DOMContentLoaded", function () {

    const categoryButtons = document.querySelectorAll(".filter-btn");
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");
    const productsGrid = document.getElementById("productsGrid");
    const products = Array.from(document.querySelectorAll(".product-card"));
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");
    const noProducts = document.getElementById("noProducts");

    let selectedCategory = "all";

    function filterProducts() {

        const searchValue = searchInput.value.toLowerCase().trim();
        const maxPrice = Number(priceRange.value);

        let visibleCount = 0;

        products.forEach(product => {

            const category = product.dataset.category;
            const price = Number(product.dataset.price);
            const name = product.querySelector("h3").textContent.toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const searchMatch = name.includes(searchValue);

            const priceMatch = price <= maxPrice;

            if (categoryMatch && searchMatch && priceMatch) {
                product.style.display = "";
                visibleCount++;
            } else {
                product.style.display = "none";
            }

        });

        noProducts.style.display = visibleCount === 0 ? "block" : "none";
    }

    // Category Filter
    categoryButtons.forEach(button => {

        button.addEventListener("click", function () {

            categoryButtons.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterProducts();
        });

    });

    // Max Price Range
    priceRange.addEventListener("input", function () {

        priceValue.textContent = "$" + this.value;

        filterProducts();

    });

    // Search
    searchInput.addEventListener("input", filterProducts);

    // Sorting
    sortSelect.addEventListener("change", function () {

        const sortValue = this.value;
        const sortedProducts = [...products];

        if (sortValue === "low") {

            sortedProducts.sort((a, b) =>
                Number(a.dataset.price) - Number(b.dataset.price)
            );

        } else if (sortValue === "high") {

            sortedProducts.sort((a, b) =>
                Number(b.dataset.price) - Number(a.dataset.price)
            );

        } else if (sortValue === "name") {

            sortedProducts.sort((a, b) =>
                a.querySelector("h3").textContent.localeCompare(
                    b.querySelector("h3").textContent
                )
            );

        }

        sortedProducts.forEach(product => {
            productsGrid.appendChild(product);
        });

        filterProducts();
    });

    // Add To Cart
    document.querySelectorAll(".cart-btn").forEach(button => {

        button.addEventListener("click", function () {

            const productName = this.closest(".product-card")
                .querySelector("h3").textContent;

            alert(productName + " added to cart!");

        });

    });

});
