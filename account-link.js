
// ==============================
// ACCOUNT NAVIGATION
// ==============================

const accountLink = document.querySelector(".account-link");

async function updateAccountLink() {

    if (!accountLink) {
        return;
    }

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {

        console.error("Account status error:", error);

        accountLink.textContent = "Log In";
        accountLink.href = "login.html";

        return;
    }

    if (data.session) {

        // User is logged in

        accountLink.textContent = "Log Out";
        accountLink.href = "#";

        accountLink.addEventListener("click", async function(event) {

            event.preventDefault();

            accountLink.textContent = "Logging out...";
            accountLink.style.pointerEvents = "none";

            const { error } = await supabaseClient.auth.signOut();

            if (error) {

                console.error("Logout error:", error);

                accountLink.textContent = "Log Out";
                accountLink.style.pointerEvents = "";

                return;
            }

            window.location.href = "index.html";

        });

    } else {

        // User is not logged in

        accountLink.textContent = "Log In";
        accountLink.href = "login.html";

    }

}

updateAccountLink();
