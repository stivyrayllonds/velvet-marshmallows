
// ==============================
// MY REDEEMED REWARDS
// ==============================

async function loadRedeemedRewards() {

    const loadingMessage = document.querySelector("#rewards-loading");
    const emptyMessage = document.querySelector("#rewards-empty");
    const rewardsList = document.querySelector("#redeemed-rewards-list");
    const rewardsCount = document.querySelector("#redeemed-count");

    try {

        // Check the current user

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            window.location.href = "login.html";
            return;
        }

        const user = sessionData.session.user;

        // Load redeemed rewards

        const { data: rewards, error } = await supabaseClient
            .from("reward_redemptions")
            .select("id, points_spent, reward_value, redeemed_at")
            .eq("user_id", user.id)
            .order("redeemed_at", { ascending: false });

        if (error) {
            throw error;
        }

        loadingMessage.hidden = true;

        // Update rewards count

        const count = rewards.length;

        rewardsCount.textContent =
            `${count} ${count === 1 ? "reward" : "rewards"}`;

        // Show empty state

        if (count === 0) {
            emptyMessage.hidden = false;
            return;
        }

        // Display redeemed rewards

        rewards.forEach(function(reward) {

            const rewardItem = document.createElement("div");
            rewardItem.classList.add("redeemed-reward-item");

            const rewardInfo = document.createElement("div");
            rewardInfo.classList.add("redeemed-reward-info");

            const rewardTitle = document.createElement("h4");
            rewardTitle.textContent = "Your €5 Little Treat";

            const rewardDetails = document.createElement("p");

            const rewardDate = new Date(
                reward.redeemed_at
            ).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            rewardDetails.textContent =
                `Redeemed on ${rewardDate} · ${reward.points_spent} points used`;

            const rewardValue = document.createElement("div");
            rewardValue.classList.add("redeemed-reward-value");

            rewardValue.textContent =
                `€${Number(reward.reward_value).toFixed(2)}`;

            rewardInfo.append(rewardTitle, rewardDetails);

            rewardItem.append(rewardInfo, rewardValue);

            rewardsList.appendChild(rewardItem);

        });

    } catch (error) {

        loadingMessage.textContent =
            "Unable to load your rewards. Please try again later.";

        console.error("Redeemed rewards error:", error);

    }

}


// Load redeemed rewards

loadRedeemedRewards();
