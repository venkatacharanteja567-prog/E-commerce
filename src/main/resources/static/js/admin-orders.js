// ========================================
// ShopEase - Admin Orders
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    loadAdminOrders();

});


// ========================================
// LOAD ORDERS
// ========================================

async function loadAdminOrders() {

    const container =
        document.getElementById("adminOrdersContainer");

    if (!container) {
        return;
    }

    container.innerHTML = `
        <div class="admin-loading">
            Loading orders...
        </div>
    `;

    try {

        const response = await fetch(
            "http://localhost:8080/orders",
            {
                method: "GET",
                headers: getAuthHeaders()
            }
        );

        if (!response.ok) {

            throw new Error(
                `Orders API returned HTTP ${response.status}`
            );

        }

        const orders = await response.json();

        console.log("Admin Orders:", orders);

        updateStatistics(orders);

        displayAdminOrders(orders);

    } catch (error) {

        console.error(
            "Admin Orders Error:",
            error
        );

        container.innerHTML = `

            <div class="admin-error">

                <h3>
                    Unable to load orders.
                </h3>

                <p>
                    ${error.message}
                </p>

                <button
                    onclick="loadAdminOrders()">

                    🔄 Try Again

                </button>

            </div>

        `;

    }

}


// ========================================
// DISPLAY ORDERS
// ========================================

function displayAdminOrders(orders) {

    const container =
        document.getElementById("adminOrdersContainer");

    if (!orders || orders.length === 0) {

        container.innerHTML = `

            <div class="admin-empty">

                <h2>
                    No Orders Found
                </h2>

                <p>
                    There are no customer orders yet.
                </p>

            </div>

        `;

        return;

    }

    container.innerHTML = "";

    orders.forEach(function (order) {

        const card =
            document.createElement("div");

        card.className =
            "admin-order-card";

        const products =
            order.productIds || [];

        const status =
            order.status || "PLACED";

        card.innerHTML = `

            <div class="admin-order-header">

                <div>

                    <h2>
                        Order #${order.orderId}
                    </h2>

                    <p class="order-date">
                        📅 ${formatDate(order.orderDate)}
                    </p>

                </div>

                <div class="admin-order-total">

                    ₹${formatAmount(order.totalAmount)}

                </div>

            </div>


            <div class="admin-order-info">

                <div class="admin-info-item">

                    <span>
                        User ID
                    </span>

                    <strong>
                        #${order.userId}
                    </strong>

                </div>


                <div class="admin-info-item">

                    <span>
                        Products
                    </span>

                    <strong>
                        ${products.length}
                    </strong>

                </div>


                <div class="admin-info-item">

                    <span>
                        Status
                    </span>

                    <strong class="status-${status.toLowerCase()}">

                        ${status}

                    </strong>

                </div>

            </div>


            <div class="admin-products">

                <h3>
                    Products
                </h3>

                <div class="product-id-list">

                    ${
            products.length > 0

                ?

                products.map(function (productId) {

                    return `

                                <span>
                                    Product #${productId}
                                </span>

                            `;

                }).join("")

                :

                `

                            <span>
                                No products
                            </span>

                        `
        }

                </div>

            </div>


            <div class="admin-order-actions">

                <button
                    class="delete-order-btn"
                    onclick="deleteAdminOrder(${order.orderId})">

                    🗑 Delete Order

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


// ========================================
// DELETE ORDER
// ========================================

async function deleteAdminOrder(orderId) {

    const confirmation =
        confirm(
            `Are you sure you want to delete Order #${orderId}?`
        );

    if (!confirmation) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/orders/${orderId}`,
            {
                method: "DELETE",
                headers: getAuthHeaders()
            }
        );

        if (!response.ok) {

            throw new Error(
                `Delete API returned HTTP ${response.status}`
            );

        }

        alert(
            `Order #${orderId} deleted successfully`
        );

        loadAdminOrders();

    } catch (error) {

        console.error(
            "Delete Order Error:",
            error
        );

        alert(
            `Failed to delete order: ${error.message}`
        );

    }

}


// ========================================
// STATISTICS
// ========================================

function updateStatistics(orders) {

    let placed = 0;

    let shipped = 0;

    let delivered = 0;


    orders.forEach(function (order) {

        const status =
            (
                order.status || ""
            ).toUpperCase();


        if (status === "PLACED") {
            placed++;
        }


        if (status === "SHIPPED") {
            shipped++;
        }


        if (status === "DELIVERED") {
            delivered++;
        }

    });


    const totalOrders =
        document.getElementById("totalOrders");

    if (totalOrders) {

        totalOrders.textContent =
            orders.length;

    }


    const placedOrders =
        document.getElementById("placedOrders");

    if (placedOrders) {

        placedOrders.textContent =
            placed;

    }


    const shippedOrders =
        document.getElementById("shippedOrders");

    if (shippedOrders) {

        shippedOrders.textContent =
            shipped;

    }


    const deliveredOrders =
        document.getElementById("deliveredOrders");

    if (deliveredOrders) {

        deliveredOrders.textContent =
            delivered;

    }

}


// ========================================
// FORMAT DATE
// ========================================

function formatDate(date) {

    if (!date) {

        return "N/A";

    }

    return new Date(date).toLocaleString(
        "en-IN"
    );

}


// ========================================
// FORMAT AMOUNT
// ========================================

function formatAmount(amount) {

    return Number(
        amount || 0
    ).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}