// ========================================
// ShopEase - Signup JavaScript
// ========================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // --------------------------------
        // GET FORM VALUES
        // --------------------------------

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const message =
            document.getElementById("signupMessage");


        // --------------------------------
        // BASIC VALIDATION
        // --------------------------------

        if (!name || !email || !password) {

            message.textContent =
                "Please fill all fields.";

            message.style.color = "red";

            return;
        }


        message.textContent =
            "Creating account...";

        message.style.color = "#555";


        // --------------------------------
        // SIGNUP API
        // --------------------------------

        try {

            const response = await fetch(
                "/users/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        name: name,

                        email: email,

                        password: password

                    })
                }
            );


            // --------------------------------
            // SIGNUP FAILED
            // --------------------------------

            if (!response.ok) {

                const errorText =
                    await response.text();

                console.error(
                    "Signup error:",
                    errorText
                );

                message.textContent =
                    "Signup failed. Email may already exist.";

                message.style.color = "red";

                return;
            }


            // --------------------------------
            // SIGNUP SUCCESS
            // --------------------------------

            message.textContent =
                "Account created successfully!";

            message.style.color = "green";


            // --------------------------------
            // GO TO LOGIN
            // --------------------------------

            setTimeout(function () {

                window.location.href =
                    "login.html";

            }, 1000);


        } catch (error) {

            console.error(
                "Signup connection error:",
                error
            );

            message.textContent =
                "Unable to connect to the server.";

            message.style.color = "red";
        }

    });

}