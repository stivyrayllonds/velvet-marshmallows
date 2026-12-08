
 // ==============================
// REWARDS PAGE AUTHENTICATION
// ==============================

async function checkUserAccess() {

    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        window.location.href = "login.html";
        return;
    }

    const user = data.session.user;

    // Get user's profile from Supabase

    const { data: profile, error: profileError } = await supabaseClient
        .from("profiles")
        .select("full_name, points")
        .eq("id", user.id)
        .single();

    if (profileError) {
        console.error("Profile loading error:", profileError);
        return;
    }

    // Display user's name

    const profileName = document.querySelector("#profile-name");

    profileName.textContent =
        profile.full_name || user.email;

    // Display points balance

    const points = profile.points;
    const pointsBalance = document.querySelector("#points-balance");

    pointsBalance.textContent = points;

    // Calculate progress

    const rewardTarget = 300;
    const remainingPoints = Math.max(rewardTarget - points, 0);
    const progress = Math.min((points / rewardTarget) * 100, 100);

    document.querySelector("#progress-text").textContent =
        `${points} / ${rewardTarget}`;

    document.querySelector("#progress-fill").style.width =
        `${progress}%`;

    // Update reward message

    const pointsHint = document.querySelector("#points-hint");

    if (remainingPoints === 0) {

        pointsHint.textContent =
            "You've earned your €5 reward!";

    } else {

        pointsHint.textContent =
            `${remainingPoints} more points until your €5 reward.`;

    }

    console.log("Profile loaded successfully:", profile);

}

checkUserAccess();

// ==============================
// USER LOGOUT
// ==============================

const logoutButton = document.querySelector("#logout-button");

if (logoutButton) {

    logoutButton.addEventListener("click", async function() {

        logoutButton.disabled = true;
        logoutButton.textContent = "Logging out...";

        const { error } = await supabaseClient.auth.signOut();

        if (error) {

            console.error("Logout error:", error);

            logoutButton.disabled = false;
            logoutButton.textContent = "Log Out";

            return;
        }

        window.location.href = "login.html";

    });

}
