// ========================================
// ShopEase - Authentication JavaScript
// ========================================


// ========================================
// LOGIN
// ========================================

async function login(event) {

    event.preventDefault();

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const message =
        document.getElementById("loginMessage");


    if (!emailInput || !passwordInput) {

        console.error(
            "Email or password field not found."
        );

        return;
    }


    const email =
        emailInput.value.trim();

    const password =
        passwordInput.value.trim();


    // ========================================
    // VALIDATION
    // ========================================

    if (!email || !password) {

        if (message) {
            message.textContent =
                "Please enter email and password.";

            message.style.color = "red";
        }

        return;
    }


    try {

        // ========================================
        // SIGNIN API
        // ========================================

        const response = await fetch(
            "http://localhost:8080/users/signin",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );


        // ========================================
        // LOGIN FAILED
        // ========================================

        if (!response.ok) {

            const errorText =
                await response.text();

            console.error(
                "Login failed:",
                errorText
            );

            if (message) {

                message.textContent =
                    "Invalid email or password.";

                message.style.color =
                    "red";
            }

            return;
        }


        // ========================================
        // GET JWT
        // ========================================

        const token =
            await response.text();


        console.log(
            "Login successful"
        );

        console.log(
            "JWT received"
        );


        // ========================================
        // SAVE JWT
        // ========================================

        localStorage.setItem(
            "token",
            token
        );


        // ========================================
        // SAVE EXISTING CART ID
        // ========================================

        // Your current cart is ID 4.
        // We will not create another cart here.

        if (!localStorage.getItem("cartId")) {

            localStorage.setItem(
                "cartId",
                "4"
            );
        }


        // ========================================
        // SAVE EMAIL
        // ========================================

        localStorage.setItem(
            "userEmail",
            email
        );


        // ========================================
        // SUCCESS MESSAGE
        // ========================================

        if (message) {

            message.textContent =
                "Login successful!";

            message.style.color =
                "green";
        }


        // ========================================
        // REDIRECT
        // ========================================

        setTimeout(function () {

            window.location.href =
                "products.html";

        }, 500);


    } catch (error) {

        console.error(
            "Login error:",
            error
        );

        if (message) {

            message.textContent =
                "Unable to connect to the server. Make sure Spring Boot is running.";

            message.style.color =
                "red";
        }
    }
}


// ========================================
// LOGOUT
// ========================================

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("userEmail");

    localStorage.removeItem("cartId");

    window.location.href =
        "login.html";
}


// ========================================
// CONNECT LOGIN FORM
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const loginForm =
            document.getElementById("loginForm");


        if (loginForm) {

            loginForm.addEventListener(
                "submit",
                login
            );
        }

    }
);