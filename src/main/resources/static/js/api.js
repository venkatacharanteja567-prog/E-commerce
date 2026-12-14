// ========================================
// ShopEase - API Configuration
// ========================================

const API = {

    // ================================
    // USER APIs
    // ================================

    signup: "/users/signup",

    signin: "/users/signin",


    // ================================
    // PRODUCT APIs
    // ================================

    products: "/products",


    // ================================
    // CART APIs
    // ================================

    cart: "/cart",


    // ================================
    // ORDER APIs
    // ================================

    orders: "/orders"

};


// ========================================
// GET JWT TOKEN
// ========================================

function getToken() {

    return localStorage.getItem("token");

}


// ========================================
// GET AUTH HEADERS
// ========================================

function getAuthHeaders() {

    const token = getToken();

    return {

        "Content-Type": "application/json",

        "Authorization": "Bearer " + token

    };

}


// ========================================
// GET USER ID
// ========================================

function getUserId() {

    return localStorage.getItem("userId");

}


// ========================================
// GET CART ID
// ========================================

function getCartId() {

    return localStorage.getItem("cartId");

}


// ========================================
// SAVE CART ID
// ========================================

function saveCartId(cartId) {

    localStorage.setItem(
        "cartId",
        cartId
    );

}


// ========================================
// LOGOUT
// ========================================

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("userId");

    localStorage.removeItem("userEmail");

    localStorage.removeItem("cartId");

    window.location.href =
        "login.html";

}