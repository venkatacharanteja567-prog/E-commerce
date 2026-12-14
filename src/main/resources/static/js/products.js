// ========================================
// ShopEase - Products JavaScript
// ========================================

let currentCategory = "all";


// ========================================
// CATEGORY FILTER
// ========================================

function filterCategory(category, button) {

    currentCategory = category;

    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    applyFilters();
}


// ========================================
// SEARCH PRODUCTS
// ========================================

function filterProducts() {
    applyFilters();
}


// ========================================
// APPLY CATEGORY + SEARCH FILTER
// ========================================

function applyFilters() {

    const searchInput =
        document.getElementById("searchInput");

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const products =
        document.querySelectorAll(".product-card");

    let visibleCount = 0;

    products.forEach(function (product) {

        const category =
            product.dataset.category || "";

        const name =
            product.dataset.name || "";

        const nameLower =
            name.toLowerCase();

        const categoryMatch =
            currentCategory === "all" ||
            category === currentCategory;

        const searchMatch =
            nameLower.includes(searchText);

        if (categoryMatch && searchMatch) {

            product.style.display = "";

            visibleCount++;

        } else {

            product.style.display = "none";
        }
    });


    const productCount =
        document.getElementById("productCount");

    if (productCount) {

        productCount.textContent =
            visibleCount + " Products";
    }
}


// ========================================
// ADD PRODUCT TO CART
// ========================================

async function addToCart(productId) {

    const token =
        localStorage.getItem("token");

    const cartId =
        localStorage.getItem("cartId");


    // ------------------------------------
    // CHECK LOGIN
    // ------------------------------------

    if (!token) {

        alert("Please login first.");

        window.location.href =
            "login.html";

        return;
    }


    // ------------------------------------
    // CHECK CART
    // ------------------------------------

    if (!cartId) {

        alert(
            "Cart not found. Please login again."
        );

        return;
    }


    console.log("Token exists:", !!token);
    console.log("Cart ID:", cartId);
    console.log("Product ID:", productId);


    // ------------------------------------
    // CALL SPRING BOOT CART API
    // ------------------------------------

    try {

        const response = await fetch(
            `http://localhost:8080/cart/${cartId}/products/${productId}`,
            {
                method: "POST",

                headers: {
                    "Authorization":
                        "Bearer " + token
                }
            }
        );


        // --------------------------------
        // ERROR RESPONSE
        // --------------------------------

        if (!response.ok) {

            const errorText =
                await response.text();

            console.error(
                "Cart API Error:",
                response.status,
                errorText
            );

            alert(
                "Failed to add product to cart."
            );

            return;
        }


        // --------------------------------
        // SUCCESS RESPONSE
        // --------------------------------

        const cart =
            await response.json();

        console.log(
            "Updated Cart:",
            cart
        );

        alert(
            "Product added to cart successfully!"
        );

    } catch (error) {

        console.error(
            "Add to cart error:",
            error
        );

        alert(
            "Unable to connect to Spring Boot server."
        );
    }
}


// ========================================
// INITIALIZE PRODUCTS PAGE
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        applyFilters();

    }
);