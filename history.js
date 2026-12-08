
// ==============================
// PURCHASE HISTORY
// ==============================

async function loadPurchaseHistory() {

    const loadingMessage = document.querySelector("#history-loading");
    const emptyMessage = document.querySelector("#history-empty");
    const tableWrapper = document.querySelector("#history-table-wrapper");
    const tableBody = document.querySelector("#history-table-body");
    const transactionCount = document.querySelector("#transaction-count");

    try {

        // Check the current user

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            window.location.href = "login.html";
            return;
        }

        const user = sessionData.session.user;

        // Load the user's transactions

        const { data: transactions, error } = await supabaseClient
            .from("point_transactions")
            .select("order_reference, amount, points, created_at")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        loadingMessage.hidden = true;

        // Update transaction count

        const count = transactions.length;

        transactionCount.textContent =
            `${count} ${count === 1 ? "transaction" : "transactions"}`;

        // Show empty state

        if (count === 0) {
            emptyMessage.hidden = false;
            return;
        }

        // Display transactions

        transactions.forEach(function(transaction) {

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

            tableBody.appendChild(row);

        });

        tableWrapper.hidden = false;

    } catch (error) {

        loadingMessage.textContent =
            "Unable to load your purchase history. Please try again later.";

        console.error("Purchase history error:", error);

    }

}


// Load purchase history

loadPurchaseHistory();
