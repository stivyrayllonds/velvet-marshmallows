
// ==============================
// CUSTOMER DETAILS
// ==============================

const detailsSection = document.querySelector(
    "#customer-details-section"
);

const detailsLoading = document.querySelector("#details-loading");
const detailsError = document.querySelector("#details-error");


// ==============================
// LOAD CUSTOMER DETAILS
// ==============================

async function loadCustomerDetails(customerId) {

    detailsSection.hidden = false;
    detailsLoading.hidden = false;
    detailsError.textContent = "";

    detailsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    try {

        // Get customer details from Supabase

        const { data, error } = await supabaseClient.rpc(
            "get_customer_details",
            {
                p_user_id: customerId
            }
        );

        if (error) {
            throw error;
        }

        const customer = data;

        // Basic information

        document.querySelector("#details-customer-name").textContent =
            customer.full_name || "Customer";

        document.querySelector("#details-customer-email").textContent =
            customer.email || "";

        // Customer statistics

        document.querySelector("#details-points").textContent =
            customer.points;

        document.querySelector("#details-purchases").textContent =
            customer.total_purchases;

        document.querySelector("#details-spent").textContent =
            `€${Number(customer.total_spent).toFixed(2)}`;

        document.querySelector("#details-earned").textContent =
            customer.total_points_earned;

        document.querySelector("#details-rewards").textContent =
            customer.total_rewards;

        document.querySelector("#details-redeemed").textContent =
            customer.total_points_redeemed;

        // Purchase history

        const transactionsBody = document.querySelector(
            "#details-transactions-body"
        );

        const noTransactions = document.querySelector(
            "#details-no-transactions"
        );

        transactionsBody.replaceChildren();

        noTransactions.hidden = customer.transactions.length > 0;

        customer.transactions.forEach(function(transaction) {

            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            const orderCell = document.createElement("td");
            const amountCell = document.createElement("td");
            const pointsCell = document.createElement("td");

            dateCell.textContent =
                new Date(transaction.created_at).toLocaleDateString(
                    "en-GB",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );

            orderCell.textContent = transaction.order_reference;

            amountCell.textContent =
                `€${Number(transaction.amount).toFixed(2)}`;

            pointsCell.textContent = `+${transaction.points}`;
            pointsCell.classList.add("points-earned");

            row.append(
                dateCell,
                orderCell,
                amountCell,
                pointsCell
            );

            transactionsBody.appendChild(row);

        });

        // Redeemed rewards

        const rewardsList = document.querySelector(
            "#details-rewards-list"
        );

        const noRewards = document.querySelector(
            "#details-no-rewards"
        );

        rewardsList.replaceChildren();

        noRewards.hidden = customer.rewards.length > 0;

        customer.rewards.forEach(function(reward) {

            const item = document.createElement("div");
            item.classList.add("redeemed-reward-item");

            const info = document.createElement("div");
            info.classList.add("redeemed-reward-info");

            const title = document.createElement("h4");
            title.textContent = "Your €5 Little Treat";

            const date = document.createElement("p");

            date.textContent =
                `Redeemed on ${
                    new Date(reward.redeemed_at).toLocaleDateString(
                        "en-GB",
                        {
                            day: "2-digit",
                            month: "short",
                            year: "numeric"
                        }
                    )
                } · ${reward.points_spent} points used`;

            const value = document.createElement("div");
            value.classList.add("redeemed-reward-value");

            value.textContent =
                `€${Number(reward.reward_value).toFixed(2)}`;

            info.append(title, date);
            item.append(info, value);

            rewardsList.appendChild(item);

        });

        detailsLoading.hidden = true;

    } catch (error) {

        detailsLoading.hidden = true;

        detailsError.textContent =
            "Unable to load customer details. Please try again.";

        console.error("Customer details error:", error);

    }

}


// ==============================
// CLOSE CUSTOMER DETAILS
// ==============================

document.querySelector("#close-customer-details")
    .addEventListener("click", function() {

        detailsSection.hidden = true;

        document.querySelector("#customers-section")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });
