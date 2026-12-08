
// ==============================
// UPDATE USER PASSWORD
// ==============================

const updatePasswordForm = document.querySelector(
    "#update-password-form"
);

if (updatePasswordForm) {

    const newPasswordInput = document.querySelector("#new-password");
    const confirmPasswordInput = document.querySelector("#confirm-password");
    const authMessage = document.querySelector("#auth-message");

    const submitButton = updatePasswordForm.querySelector(
        'button[type="submit"]'
    );

    let recoveryReady = false;

    function showPasswordForm() {

        recoveryReady = true;

        updatePasswordForm.hidden = false;

        authMessage.textContent =
            "Your reset link is valid. You can now create a new password.";

        authMessage.style.color = "#789889";

    }

    // Check the recovery session

    supabaseClient.auth.onAuthStateChange(function(event, session) {

        if (event === "PASSWORD_RECOVERY" && session) {
            showPasswordForm();
        }

    });

    async function checkRecoverySession() {

        const { data, error } = await supabaseClient.auth.getSession();

        if (error) {
            authMessage.textContent = error.message;
            authMessage.style.color = "#D9534F";
            return;
        }

        if (data.session) {
            showPasswordForm();
        } else {
            authMessage.textContent =
                "This reset link is invalid or has expired. Please request a new one.";

            authMessage.style.color = "#D9534F";
        }

    }

    checkRecoverySession();


    // Save the new password

    updatePasswordForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!recoveryReady) {
            return;
        }

        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (newPassword.length < 6) {

            authMessage.textContent =
                "Password must contain at least 6 characters.";

            authMessage.style.color = "#D9534F";
            return;

        }

        if (newPassword !== confirmPassword) {

            authMessage.textContent =
                "Passwords do not match.";

            authMessage.style.color = "#D9534F";
            return;

        }

        submitButton.disabled = true;
        submitButton.textContent = "Updating...";

        authMessage.textContent = "";

        try {

            const { error } = await supabaseClient.auth.updateUser({
                password: newPassword
            });

            if (error) {
                throw error;
            }

            authMessage.textContent =
                "Your password has been updated successfully!";

            authMessage.style.color = "#789889";

            updatePasswordForm.reset();

            setTimeout(function() {
                window.location.href = "rewards.html";
            }, 1500);

        } catch (error) {

            authMessage.textContent = error.message;
            authMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Update Password";

        }

    });

}
