
// ==============================
// USER REGISTRATION
// ==============================

const registerForm = document.querySelector("#register-form");

if (registerForm) {

    const nameInput = document.querySelector("#register-name");
    const emailInput = document.querySelector("#register-email");
    const passwordInput = document.querySelector("#register-password");
    const authMessage = document.querySelector("#auth-message");
    const submitButton = registerForm.querySelector('button[type="submit"]');

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        authMessage.textContent = "";
        authMessage.style.color = "";

        submitButton.disabled = true;
        submitButton.textContent = "Creating account...";

        try {
 
        const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
        data: {
            full_name: name
        },
        emailRedirectTo: "http://127.0.0.1:5500/index.html"
        }
        });

        
            if (error) {
                throw error;
            }

            if (data.session) {

                authMessage.textContent =
                    "Your account has been created successfully!";

            } else {

                authMessage.textContent =
                    "Registration successful! Please check your email to confirm your account.";

            }

            authMessage.style.color = "#789889";
            registerForm.reset();

        } catch (error) {

            authMessage.textContent = error.message;
            authMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Create Account";

        }

    });

}

// ==============================
// USER LOGIN
// ==============================

const loginForm = document.querySelector("#login-form");

if (loginForm) {

    const emailInput = document.querySelector("#login-email");
    const passwordInput = document.querySelector("#login-password");
    const authMessage = document.querySelector("#auth-message");
    const submitButton = loginForm.querySelector('button[type="submit"]');

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        authMessage.textContent = "";
        authMessage.style.color = "";

        submitButton.disabled = true;
        submitButton.textContent = "Logging in...";

        try {

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) {
                throw error;
            }

            authMessage.textContent = "Login successful!";
            authMessage.style.color = "#789889";

            window.location.href = "rewards.html";

        } catch (error) {

            authMessage.textContent = error.message;
            authMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Log In";

        }

    });

}

// ==============================
// REDIRECT AUTHENTICATED USERS
// ==============================

async function redirectAuthenticatedUsers() {

    const currentPage = window.location.pathname;

    const isAuthPage =
        currentPage.endsWith("/login.html") ||
        currentPage.endsWith("/register.html");

    if (!isAuthPage) {
        return;
    }

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Session check error:", error);
        return;
    }

    if (data.session) {
        window.location.href = "rewards.html";
    }

}

redirectAuthenticatedUsers();

// ==============================
// PASSWORD RESET REQUEST
// ==============================

const resetRequestForm = document.querySelector("#reset-request-form");

if (resetRequestForm) {

    const emailInput = document.querySelector("#reset-email");
    const authMessage = document.querySelector("#auth-message");
    const submitButton = resetRequestForm.querySelector(
        'button[type="submit"]'
    );

    resetRequestForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = emailInput.value.trim();

        authMessage.textContent = "";
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {

            const { error } = await supabaseClient.auth.resetPasswordForEmail(
                email,
                {
                    redirectTo: "http://127.0.0.1:5500/update-password.html"
                }
            );

            if (error) {
                throw error;
            }

            authMessage.textContent =
                "If an account exists with this email, a password reset link has been sent.";

            authMessage.style.color = "#789889";

            resetRequestForm.reset();

        } catch (error) {

            authMessage.textContent = error.message;
            authMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Reset Link";

        }

    });

}
