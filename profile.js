
// ==============================
// USER PROFILE
// ==============================

async function loadUserProfile() {

    const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError || !sessionData.session) {
        window.location.href = "login.html";
        return;
    }

    const user = sessionData.session.user;

    const { data: profile, error: profileError } =
        await supabaseClient
            .from("profiles")
            .select("full_name")
            .eq("id", user.id)
            .single();

    if (profileError) {
        console.error("Profile loading error:", profileError);
        return;
    }

    document.querySelector("#profile-full-name").value =
        profile.full_name || "";

    document.querySelector("#profile-email").value =
        user.email || "";

}


// ==============================
// UPDATE PROFILE
// ==============================

const profileForm = document.querySelector("#profile-form");

if (profileForm) {

    const nameInput = document.querySelector("#profile-full-name");
    const emailInput = document.querySelector("#profile-email");
    const profileMessage = document.querySelector("#profile-message");

    const submitButton = profileForm.querySelector(
        'button[type="submit"]'
    );

    profileForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const newName = nameInput.value.trim();
        const newEmail = emailInput.value.trim();

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            profileMessage.textContent = "Please log in again.";
            profileMessage.style.color = "#D9534F";
            return;
        }

        const user = sessionData.session.user;

        profileMessage.textContent = "";
        submitButton.disabled = true;
        submitButton.textContent = "Saving...";

        try {

            // Update the user's name

            const { error: nameError } = await supabaseClient
                .from("profiles")
                .update({
                    full_name: newName
                })
                .eq("id", user.id);

            if (nameError) {
                throw nameError;
            }

            // Update email if it has changed

            if (newEmail !== user.email) {

                const { error: emailError } =
                    await supabaseClient.auth.updateUser({
                        email: newEmail
                    });

                if (emailError) {
                    throw emailError;
                }

                profileMessage.textContent =
                    "Name saved! Please check your email to confirm your new address.";

            } else {

                profileMessage.textContent =
                    "Your profile has been updated successfully!";

            }

            profileMessage.style.color = "#789889";

            // Update the loyalty card name

            document.querySelector("#profile-name").textContent =
                newName || user.email;

        } catch (error) {

            profileMessage.textContent = error.message;
            profileMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Save Changes";

        }

    });

}


// Load profile information

loadUserProfile();

// ==============================
// CHANGE PASSWORD
// ==============================

const changePasswordForm = document.querySelector(
    "#change-password-form"
);

if (changePasswordForm) {

    const newPasswordInput = document.querySelector(
        "#profile-new-password"
    );

    const confirmPasswordInput = document.querySelector(
        "#profile-confirm-password"
    );

    const passwordMessage = document.querySelector(
        "#password-message"
    );

    const submitButton = changePasswordForm.querySelector(
        'button[type="submit"]'
    );

    changePasswordForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        passwordMessage.textContent = "";

        if (newPassword.length < 6) {
            passwordMessage.textContent =
                "Password must contain at least 6 characters.";

            passwordMessage.style.color = "#D9534F";
            return;
        }

        if (newPassword !== confirmPassword) {
            passwordMessage.textContent =
                "Passwords do not match.";

            passwordMessage.style.color = "#D9534F";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Updating...";

        try {

            const { error } = await supabaseClient.auth.updateUser({
                password: newPassword
            });

            if (error) {
                throw error;
            }

            passwordMessage.textContent =
                "Your password has been updated successfully!";

            passwordMessage.style.color = "#789889";

            changePasswordForm.reset();

        } catch (error) {

            passwordMessage.textContent = error.message;
            passwordMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Update Password";

        }

    });

}
