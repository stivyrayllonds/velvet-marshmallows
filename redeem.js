
// ==============================
// REDEEM REWARD
// ==============================

const redeemButton = document.querySelector("#redeem-button");
const redeemMessage = document.querySelector("#redeem-message");


// ==============================
// CHECK AVAILABLE POINTS
// ==============================

async function checkRedeemAvailability() {

    if (!redeemButton) {
        return;
    }

    try {

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            window.location.href = "login.html";
            return;
        }

        const user = sessionData.session.user;

        const { data: profile, error } = await supabaseClient
            .from("profiles")
            .select("points")
            .eq("id", user.id)
            .single();

        if (error) {
            throw error;
        }

        redeemButton.disabled = profile.points < 300;

    } catch (error) {

        console.error("Reward availability error:", error);

        redeemButton.disabled = true;

    }

}


// ==============================
// REDEEM 300 POINTS
// ==============================

if (redeemButton) {

    redeemButton.addEventListener("click", async function() {

        redeemButton.disabled = true;
        redeemButton.textContent = "Redeeming...";
        redeemMessage.textContent = "";

        try {

            const { data, error } = await supabaseClient.rpc(
                "redeem_reward"
            );

            if (error) {
                throw error;
            }

            redeemMessage.textContent =
                "Congratulations! You've redeemed 300 points for a €5 reward!";

            redeemMessage.style.color = "#789889";

            redeemButton.textContent = "Reward Redeemed!";

            console.log("Reward redemption:", data);

            // Refresh balance and purchase history

            setTimeout(function() {
                window.location.reload();
            }, 2000);

        } catch (error) {

            redeemMessage.textContent = error.message;
            redeemMessage.style.color = "#D9534F";

            redeemButton.textContent = "Redeem 300 Points for €5";

            await checkRedeemAvailability();

        }

    });

}


// Check availability when the page loads

checkRedeemAvailability();
