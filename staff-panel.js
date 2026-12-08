
// ==============================
// STAFF PANEL
// ==============================

const customerSearchForm = document.querySelector("#customer-search-form");
const pointsForm = document.querySelector("#points-form");

const customerMessage = document.querySelector("#customer-message");
const pointsMessage = document.querySelector("#points-message");
const customerResult = document.querySelector("#customer-result");

let selectedCustomer = null;


// ==============================
// CUSTOMER SEARCH
// ==============================

if (customerSearchForm) {

    customerSearchForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.querySelector("#customer-email").value.trim();

        customerMessage.textContent = "Searching...";
        customerMessage.style.color = "#789889";

        customerResult.hidden = true;
        selectedCustomer = null;

        try {

            const { data, error } = await supabaseClient.rpc(
                "find_customer_by_email",
                {
                    p_email: email
                }
            );

            if (error) {
                throw error;
            }

            if (!data || data.length === 0) {
                customerMessage.textContent = "Customer not found.";
                customerMessage.style.color = "#D9534F";
                return;
            }

            selectedCustomer = data[0];

            document.querySelector("#customer-name").textContent =
                selectedCustomer.full_name || "Customer";

            document.querySelector("#customer-balance").textContent =
                selectedCustomer.points;

            customerResult.hidden = false;

            customerMessage.textContent = "Customer found!";
            customerMessage.style.color = "#789889";

        } catch (error) {

            customerMessage.textContent = error.message;
            customerMessage.style.color = "#D9534F";

        }

    });

}



// ==============================
// AWARD POINTS
// ==============================

if (pointsForm) {

    pointsForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!selectedCustomer) {
            pointsMessage.textContent = "Find a customer first.";
            pointsMessage.style.color = "#D9534F";
            return;
        }

        const amount = Number(
            document.querySelector("#purchase-amount").value
        );

        const orderReference = document
            .querySelector("#order-reference")
            .value.trim();

        const submitButton = pointsForm.querySelector(
            'button[type="submit"]'
        );

        pointsMessage.textContent = "";
        submitButton.disabled = true;
        submitButton.textContent = "Adding points...";

        try {

            const { data, error } = await supabaseClient.rpc(
                "award_points",
                {
                    p_user_id: selectedCustomer.user_id,
                    p_amount: amount,
                    p_order_reference: orderReference
                }
            );

            if (error) {
                throw error;
            }

            pointsMessage.textContent =
                `Successfully awarded ${data} points!`;

            pointsMessage.style.color = "#789889";

            pointsForm.reset();

            // Refresh customer balance

            const { data: updatedData, error: refreshError } =
                await supabaseClient.rpc(
                    "find_customer_by_email",
                    {
                        p_email: selectedCustomer.email
                    }
                );

            if (!refreshError && updatedData.length > 0) {

                selectedCustomer = updatedData[0];

                document.querySelector("#customer-balance").textContent =
                    selectedCustomer.points;

            }

        } catch (error) {

            if (error.code === "23505") {

                pointsMessage.textContent =
                    "This order has already been used.";

            } else {

                pointsMessage.textContent = error.message;

            }

            pointsMessage.style.color = "#D9534F";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Award Points";

        }

    });

}
