// ========================================
// ShopEase - Customer Orders JavaScript
// ========================================


// ========================================
// PAGE LOAD
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Customer Orders page loaded."
        );

        loadOrders();

    }
);


// ========================================
// LOAD CUSTOMER ORDERS
// ========================================

async function loadOrders() {

    const token =
        localStorage.getItem("token");


    // ========================================
    // CHECK LOGIN
    // ========================================

    if (!token) {

        alert(
            "Please login first."
        );

        window.location.href =
            "login.html";

        return;
    }


    try {

        // ========================================
        // GET USER ID FROM JWT
        // ========================================

        const userId =
            getUserIdFromToken(token);


        console.log(
            "Logged-in User ID:",
            userId
        );


        if (!userId) {

            console.error(
                "User ID not found inside JWT."
            );

            showLoadError(
                "Unable to identify the logged-in user. Please login again."
            );

            return;
        }


        // ========================================
        // GET CUSTOMER ORDERS
        // ========================================

        const orderResponse =
            await fetch(
                "http://localhost:8080/orders/user/"
                + userId,
                {
                    method: "GET",

                    headers: {

                        "Authorization":
                            "Bearer " + token,

                        "Content-Type":
                            "application/json"
                    }
                }
            );


        console.log(
            "Customer Orders API Status:",
            orderResponse.status
        );


        // ========================================
        // HANDLE ORDER API ERROR
        // ========================================

        if (!orderResponse.ok) {

            const errorText =
                await orderResponse.text();

            console.error(
                "Customer Orders API Error:",
                errorText
            );

            showLoadError(
                "Unable to load orders. Please try again."
            );

            return;
        }


        // ========================================
        // GET ORDERS JSON
        // ========================================

        const orders =
            await orderResponse.json();


        console.log(
            "Customer Orders:",
            orders
        );


        // ========================================
        // NO ORDERS
        // ========================================

        if (
            !orders ||
            orders.length === 0
        ) {

            showNoOrders();

            return;
        }


        // ========================================
        // GET ALL PRODUCTS
        // ========================================

        const productResponse =
            await fetch(
                "http://localhost:8080/products",
                {
                    method: "GET",

                    headers: {

                        "Authorization":
                            "Bearer " + token,

                        "Content-Type":
                            "application/json"
                    }
                }
            );


        let products = [];


        if (productResponse.ok) {

            products =
                await productResponse.json();

        }


        console.log(
            "Products:",
            products
        );


        // ========================================
        // DISPLAY ORDERS
        // ========================================

        displayOrders(
            orders,
            products
        );


    } catch (error) {

        console.error(
            "Orders error:",
            error
        );

        showLoadError(
            "Unable to connect to the server. Make sure Spring Boot is running."
        );

    }

}


// ========================================
// GET USER ID FROM JWT
// ========================================

function getUserIdFromToken(token) {

    try {

        const tokenParts =
            token.split(".");


        if (
            tokenParts.length !== 3
        ) {

            console.error(
                "Invalid JWT token."
            );

            return null;
        }


        const payload =
            tokenParts[1];


        const decodedPayload =
            JSON.parse(
                atob(
                    payload
                        .replace(/-/g, "+")
                        .replace(/_/g, "/")
                )
            );


        console.log(
            "JWT Payload:",
            decodedPayload
        );


        // ========================================
        // CHECK COMMON USER ID CLAIMS
        // ========================================

        const userId =
            decodedPayload.userId ||
            decodedPayload.user_id ||
            decodedPayload.id;


        if (userId) {

            return Number(userId);

        }


        // ========================================
        // SOMETIMES USER ID IS STORED AS "sub"
        // ========================================

        if (
            decodedPayload.sub &&
            !isNaN(
                Number(
                    decodedPayload.sub
                )
            )
        ) {

            return Number(
                decodedPayload.sub
            );

        }


        return null;


    } catch (error) {

        console.error(
            "JWT decode error:",
            error
        );

        return null;

    }

}


// ========================================
// DISPLAY ORDERS
// ========================================

function displayOrders(
    orders,
    products
) {

    const container =
        document.getElementById(
            "ordersContainer"
        );


    if (!container) {

        console.error(
            "ordersContainer not found."
        );

        return;
    }


    container.innerHTML = "";


    orders.forEach(
        function (order) {


            // ========================================
            // CREATE ORDER CARD
            // ========================================

            const orderCard =
                document.createElement(
                    "div"
                );


            orderCard.className =
                "order-card";


            // ========================================
            // ORDER INFORMATION
            // ========================================

            const orderId =
                order.orderId;


            const status =
                order.status ||
                "PLACED";


            const totalAmount =
                Number(
                    order.totalAmount ||
                    0
                );


            const orderDate =
                order.orderDate
                    ? new Date(
                        order.orderDate
                    ).toLocaleString()
                    : "N/A";


            // ========================================
            // PRODUCT IDs
            // ========================================

            const productIds =
                order.productIds ||
                [];


            // ========================================
            // COUNT PRODUCT QUANTITY
            // ========================================

            const quantityMap = {};


            productIds.forEach(
                function (productId) {

                    if (
                        quantityMap[productId]
                    ) {

                        quantityMap[productId]++;

                    } else {

                        quantityMap[productId] = 1;

                    }

                }
            );


            // ========================================
            // PRODUCT HTML
            // ========================================

            let productsHTML =
                "";


            Object.keys(
                quantityMap
            ).forEach(
                function (productId) {

                    const quantity =
                        quantityMap[
                            productId
                            ];


                    // ========================================
                    // FIND PRODUCT
                    // ========================================

                    const product =
                        products.find(
                            function (p) {

                                return (
                                    Number(
                                        p.id ||
                                        p.productId
                                    ) ===
                                    Number(
                                        productId
                                    )
                                );

                            }
                        );


                    // ========================================
                    // PRODUCT NAME
                    // ========================================

                    const productName =
                        product
                            ? (
                                product.name ||
                                product.productName ||
                                "Product #"
                                + productId
                            )
                            : "Product #"
                            + productId;


                    // ========================================
                    // PRODUCT PRICE
                    // ========================================

                    const price =
                        product
                            ? Number(
                                product.price ||
                                product.productPrice ||
                                0
                            )
                            : 0;


                    // ========================================
                    // PRODUCT IMAGE
                    // ========================================

                    const image =
                        product
                            ? (
                                product.imageUrl ||
                                product.image ||
                                product.productImage ||
                                ""
                            )
                            : "";


                    // ========================================
                    // PRODUCT TOTAL
                    // ========================================

                    const productTotal =
                        price *
                        quantity;


                    // ========================================
                    // PRODUCT HTML
                    // ========================================

                    productsHTML += `

                        <div class="order-product">

                            <div class="product-image">

                                ${
                        image
                            ? `
                                            <img
                                                src="${image}"
                                                alt="${productName}"
                                                onerror="this.style.display='none';"
                                            >
                                          `
                            : "🛍️"
                    }

                            </div>


                            <div class="product-info">

                                <h4>
                                    ${productName}
                                </h4>

                                <p>
                                    ₹${price.toFixed(2)}
                                    ×
                                    ${quantity}
                                </p>

                            </div>


                            <div class="product-total">

                                ₹${productTotal.toFixed(2)}

                            </div>

                        </div>

                    `;

                }
            );


            // ========================================
            // SUBTOTAL
            // ========================================

            const subtotal =
                totalAmount;


            // ========================================
            // DELIVERY
            // ========================================

            const delivery =
                0;


            // ========================================
            // STATUS CLASS
            // ========================================

            let statusClass =
                "status-placed";


            if (
                status.toUpperCase() ===
                "SHIPPED"
            ) {

                statusClass =
                    "status-shipped";

            } else if (
                status.toUpperCase() ===
                "DELIVERED"
            ) {

                statusClass =
                    "status-delivered";

            } else if (
                status.toUpperCase() ===
                "CANCELLED"
            ) {

                statusClass =
                    "status-cancelled";

            }


            // ========================================
            // ORDER CARD
            // ========================================

            orderCard.innerHTML = `

                <div class="order-top">

                    <div>

                        <h2>
                            Order #${orderId}
                        </h2>

                        <p class="order-date">

                            Order Date:
                            ${orderDate}

                        </p>

                        <p class="order-status-text">

                            Status:

                            <span
                                class="${statusClass}"
                            >
                                ${status}
                            </span>

                        </p>

                    </div>


                    <div class="order-total">

                        ₹${totalAmount.toFixed(2)}

                    </div>

                </div>


                <hr>


                <div class="ordered-products">

                    <h3>
                        Products
                    </h3>

                    ${productsHTML}

                </div>


                <hr>


                <div class="order-summary">

                    <div class="summary-line">

                        <span>
                            Subtotal
                        </span>

                        <span>
                            ₹${subtotal.toFixed(2)}
                        </span>

                    </div>


                    <div class="summary-line">

                        <span>
                            Delivery
                        </span>

                        <span>
                            ₹${delivery.toFixed(2)}
                        </span>

                    </div>


                    <div class="summary-line total-line">

                        <strong>
                            Total
                        </strong>

                        <strong>
                            ₹${totalAmount.toFixed(2)}
                        </strong>

                    </div>

                </div>

            `;


            container.appendChild(
                orderCard
            );

        }
    );

}


// ========================================
// NO ORDERS
// ========================================

function showNoOrders() {

    const container =
        document.getElementById(
            "ordersContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML = `

        <div class="empty-orders">

            <h3>
                No Orders Yet
            </h3>

            <p>
                Your placed orders will appear here.
            </p>

            <button
                class="shop-button"
                onclick="goToProducts()"
            >
                Start Shopping
            </button>

        </div>

    `;

}


// ========================================
// LOAD ERROR
// ========================================

function showLoadError(
    message
) {

    const container =
        document.getElementById(
            "ordersContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML = `

        <div class="empty-orders">

            <h3>
                Unable to Load Orders
            </h3>

            <p>
                ${message}
            </p>

            <button
                class="shop-button"
                onclick="loadOrders()"
            >
                Try Again
            </button>

        </div>

    `;

}


// ========================================
// GO TO PRODUCTS
// ========================================

function goToProducts() {

    window.location.href =
        "products.html";

}