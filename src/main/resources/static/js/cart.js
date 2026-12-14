// ========================================
// ShopEase - Cart JavaScript
// ========================================

let cartData = null;
let allProducts = [];


// ========================================
// GET TOKEN
// ========================================

function getToken() {

    return localStorage.getItem("token");

}


// ========================================
// GET CART ID
// ========================================

function getCartId() {

    return localStorage.getItem("cartId");

}


// ========================================
// LOAD CART
// ========================================

async function loadCart() {

    const token = getToken();
    const cartId = getCartId();

    if (!token) {

        alert("Please login first.");

        window.location.href = "login.html";

        return;
    }

    if (!cartId) {

        showEmptyCart();

        return;
    }

    try {

        const cartResponse = await fetch(
            `http://localhost:8080/cart/${cartId}`,
            {
                method: "GET",

                headers: {
                    "Authorization": "Bearer " + token,
                    "Content-Type": "application/json"
                }
            }
        );


        if (!cartResponse.ok) {

            console.error(
                "Cart API Error:",
                cartResponse.status
            );

            alert("Unable to load cart.");

            return;
        }


        cartData = await cartResponse.json();


        console.log(
            "Cart Data:",
            cartData
        );


        // ====================================
        // GET ALL PRODUCTS
        // ====================================

        const productsResponse = await fetch(
            "http://localhost:8080/products",
            {
                method: "GET",

                headers: {
                    "Authorization": "Bearer " + token,
                    "Content-Type": "application/json"
                }
            }
        );


        if (!productsResponse.ok) {

            console.error(
                "Products API Error:",
                productsResponse.status
            );

            return;
        }


        allProducts =
            await productsResponse.json();


        console.log(
            "All Products:",
            allProducts
        );


        displayCart();

    }
    catch (error) {

        console.error(
            "Load Cart Error:",
            error
        );

        alert(
            "Unable to connect to the server."
        );
    }
}


// ========================================
// GET PRODUCT NAME
// ========================================

function getProductName(product) {

    if (!product) {

        return "";
    }


    return (
        product.name ||
        product.productName ||
        product.title ||
        product.product_name ||
        ""
    );
}


// ========================================
// GET PRODUCT PRICE
// ========================================

function getProductPrice(product) {

    if (!product) {

        return 0;
    }


    return Number(
        product.price ||
        product.productPrice ||
        product.product_price ||
        0
    );
}


// ========================================
// GET PRODUCT IMAGE
// ========================================

function getProductImage(product) {

    if (!product) {

        return "";
    }


    let image =
        product.image ||
        product.imageUrl ||
        product.productImage ||
        product.imageName ||
        "";


    if (!image) {

        return "";
    }


    if (
        image.startsWith("http://") ||
        image.startsWith("https://")
    ) {

        return image;
    }


    return `images/${image}`;
}


// ========================================
// DISPLAY CART
// ========================================

function displayCart() {

    const cartItemsContainer =
        document.getElementById("cartItems");

    const cartItemCount =
        document.getElementById("cartItemCount");

    const summaryItems =
        document.getElementById("summaryItems");

    const subtotalElement =
        document.getElementById("subtotal");

    const totalAmountElement =
        document.getElementById("totalAmount");


    if (!cartItemsContainer) {

        console.error(
            "cartItems element not found."
        );

        return;
    }


    const cartProducts =
        cartData.products || [];


    if (cartProducts.length === 0) {

        showEmptyCart();

        return;
    }


    cartItemsContainer.innerHTML = "";


    let subtotal = 0;


    cartProducts.forEach(
        (cartProduct, index) => {

            let productName = "";
            let productPrice = 0;
            let productImage = "";


            // ====================================
            // CART CONTAINS PRODUCT NAME STRING
            // ====================================

            if (typeof cartProduct === "string") {

                productName = cartProduct;


                const matchingProduct =
                    allProducts.find(
                        product =>
                            getProductName(product) ===
                            cartProduct
                    );


                if (matchingProduct) {

                    productPrice =
                        getProductPrice(
                            matchingProduct
                        );

                    productImage =
                        getProductImage(
                            matchingProduct
                        );
                }
            }


                // ====================================
                // CART CONTAINS PRODUCT OBJECT
            // ====================================

            else if (
                typeof cartProduct === "object" &&
                cartProduct !== null
            ) {

                productName =
                    getProductName(cartProduct);

                productPrice =
                    getProductPrice(cartProduct);

                productImage =
                    getProductImage(cartProduct);
            }


            if (!productName) {

                productName =
                    "Product";
            }


            productPrice =
                Number(productPrice) || 0;


            subtotal += productPrice;


            // ====================================
            // CREATE CART ITEM
            // ====================================

            const item =
                document.createElement("div");


            item.className =
                "cart-item";


            item.innerHTML = `

                <div class="cart-item-image">

                    ${
                productImage
                    ?
                    `<img
                            src="${productImage}"
                            alt="${productName}"
                        >`
                    :
                    `🛍️`
            }

                </div>


                <div class="cart-item-details">

                    <h3>
                        ${productName}
                    </h3>

                    <p>
                        ₹${productPrice.toFixed(2)}
                    </p>

                </div>


                <button
                    class="remove-cart-button"
                    onclick="removeProduct(${index})">

                    Remove

                </button>

            `;


            cartItemsContainer.appendChild(item);

        }
    );


    // ====================================
    // UPDATE COUNTS
    // ====================================

    if (cartItemCount) {

        cartItemCount.innerText =
            `${cartProducts.length} Items`;
    }


    if (summaryItems) {

        summaryItems.innerText =
            cartProducts.length;
    }


    // ====================================
    // UPDATE SUBTOTAL
    // ====================================

    if (subtotalElement) {

        subtotalElement.innerText =
            subtotal.toFixed(2);
    }


    // ====================================
    // DELIVERY
    // ====================================

    const deliveryElement =
        document.getElementById("delivery");


    const delivery = 0;


    if (deliveryElement) {

        deliveryElement.innerText =
            "₹0.00";
    }


    // ====================================
    // TOTAL
    // ====================================

    const total =
        subtotal + delivery;


    if (totalAmountElement) {

        totalAmountElement.innerText =
            total.toFixed(2);
    }

}


// ========================================
// REMOVE PRODUCT
// ========================================

async function removeProduct(index) {

    const token = getToken();
    const cartId = getCartId();


    if (
        !cartData ||
        !cartData.products ||
        !cartData.products[index]
    ) {

        return;
    }


    const cartProduct =
        cartData.products[index];


    let matchingProduct;


    if (typeof cartProduct === "string") {

        matchingProduct =
            allProducts.find(
                product =>
                    getProductName(product) ===
                    cartProduct
            );

    }
    else {

        matchingProduct =
            cartProduct;
    }


    if (!matchingProduct) {

        alert(
            "Product information not found."
        );

        return;
    }


    const productId =
        matchingProduct.productId ||
        matchingProduct.id;


    if (!productId) {

        alert(
            "Product ID not found."
        );

        return;
    }


    try {

        const response = await fetch(
            `http://localhost:8080/cart/${cartId}/products/${productId}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        "Bearer " + token
                }
            }
        );


        if (!response.ok) {

            console.error(
                "Remove Product Error:",
                response.status
            );

            alert(
                "Failed to remove product."
            );

            return;
        }


        alert(
            "Product removed from cart."
        );


        await loadCart();

    }
    catch (error) {

        console.error(
            "Remove Product Error:",
            error
        );


        alert(
            "Unable to remove product."
        );
    }

}


// ========================================
// CLEAR CART
// ========================================

async function clearCart() {

    const token = getToken();
    const cartId = getCartId();


    if (!token || !cartId) {

        alert(
            "Please login first."
        );

        return;
    }


    const confirmClear =
        confirm(
            "Are you sure you want to clear your cart?"
        );


    if (!confirmClear) {

        return;
    }


    try {

        const response = await fetch(
            `http://localhost:8080/cart/${cartId}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        "Bearer " + token
                }
            }
        );


        if (!response.ok) {

            console.error(
                "Clear Cart Error:",
                response.status
            );

            alert(
                "Failed to clear cart."
            );

            return;
        }


        alert(
            "Cart cleared successfully."
        );


        await loadCart();

    }
    catch (error) {

        console.error(
            "Clear Cart Error:",
            error
        );


        alert(
            "Unable to clear cart."
        );
    }

}


// ========================================
// PLACE ORDER
// ========================================

async function placeOrder() {

    const token = getToken();
    const cartId = getCartId();


    // ====================================
    // CHECK LOGIN
    // ====================================

    if (!token) {

        alert(
            "Please login first."
        );

        window.location.href =
            "login.html";

        return;
    }


    // ====================================
    // CHECK CART
    // ====================================

    if (!cartId) {

        alert(
            "Cart not found."
        );

        return;
    }


    if (
        !cartData ||
        !cartData.products ||
        cartData.products.length === 0
    ) {

        alert(
            "Your cart is empty."
        );

        return;
    }


    // ====================================
    // CONFIRM ORDER
    // ====================================

    const confirmOrder =
        confirm(
            "Are you sure you want to place this order?"
        );


    if (!confirmOrder) {

        return;
    }


    try {

        console.log(
            "Placing order for Cart ID:",
            cartId
        );


        // ====================================
        // CALL ORDER API
        // ====================================

        const response = await fetch(
            "http://localhost:8080/orders",
            {
                method: "POST",

                headers: {

                    "Authorization":
                        "Bearer " + token,

                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    cartId:
                        Number(cartId)

                })
            }
        );


        // ====================================
        // HANDLE ERROR
        // ====================================

        if (!response.ok) {

            const errorText =
                await response.text();


            console.error(
                "Place Order Error:",
                response.status,
                errorText
            );


            alert(
                "Failed to place order."
            );


            return;
        }


        // ====================================
        // GET ORDER RESPONSE
        // ====================================

        const order =
            await response.json();


        console.log(
            "Order Created Successfully:",
            order
        );


        // ====================================
        // SUCCESS
        // ====================================

        alert(
            "Order placed successfully! Order ID: "
            + order.orderId
            + "\nTotal Amount: ₹"
            + order.totalAmount
        );


        // ====================================
        // GO TO ORDERS PAGE
        // ====================================

        window.location.href =
            "orders.html";


    }
    catch (error) {

        console.error(
            "Place Order Error:",
            error
        );


        alert(
            "Unable to connect to the server. Make sure Spring Boot is running."
        );
    }

}


// ========================================
// GO TO PRODUCTS
// ========================================

function goToProducts() {

    window.location.href =
        "products.html";

}


// ========================================
// SHOW EMPTY CART
// ========================================

function showEmptyCart() {

    const cartItemsContainer =
        document.getElementById("cartItems");

    const cartItemCount =
        document.getElementById("cartItemCount");

    const summaryItems =
        document.getElementById("summaryItems");

    const subtotalElement =
        document.getElementById("subtotal");

    const totalAmountElement =
        document.getElementById("totalAmount");


    if (cartItemsContainer) {

        cartItemsContainer.innerHTML = `

            <div class="empty-cart">

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add some products to your cart.
                </p>

                <button
                    onclick="goToProducts()"
                    class="shop-button">

                    Continue Shopping

                </button>

            </div>

        `;
    }


    if (cartItemCount) {

        cartItemCount.innerText =
            "0 Items";
    }


    if (summaryItems) {

        summaryItems.innerText =
            "0";
    }


    if (subtotalElement) {

        subtotalElement.innerText =
            "0.00";
    }


    if (totalAmountElement) {

        totalAmountElement.innerText =
            "0.00";
    }


    const delivery =
        document.getElementById("delivery");


    if (delivery) {

        delivery.innerText =
            "₹0.00";
    }

}


// ========================================
// PAGE LOAD
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Cart page loaded."
        );


        loadCart();

    }
);