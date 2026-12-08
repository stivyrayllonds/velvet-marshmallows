
// ==============================
// CUSTOMER DIRECTORY
// ==============================

const customersFilter = document.querySelector("#customers-filter");
const customersMessage = document.querySelector("#customers-message");
const customersTableBody = document.querySelector("#customers-table-body");
const customersTableWrapper = document.querySelector("#customers-table-wrapper");
const customersCount = document.querySelector("#customers-count");

let allCustomers = [];


// ==============================
// DISPLAY CUSTOMERS
// ==============================

function displayCustomers(customers) {

    customersTableBody.replaceChildren();

    if (customers.length === 0) {

        customersMessage.textContent = "No customers found.";
        customersMessage.style.color = "#8A7060";

        customersTableWrapper.hidden = true;

        return;
    }

    customersMessage.textContent = "";
    customersTableWrapper.hidden = false;

    customers.forEach(function(customer) {

        const row = document.createElement("tr");
        row.classList.add("customer-row");
row.setAttribute("tabindex", "0");
row.setAttribute("role", "button");
row.setAttribute(
    "aria-label",
    `Open profile of ${customer.full_name || customer.email}`
);

row.addEventListener("click", function() {
    loadCustomerDetails(customer.user_id);
});

row.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadCustomerDetails(customer.user_id);
    }

});

        const nameCell = document.createElement("td");
        const emailCell = document.createElement("td");
        const pointsCell = document.createElement("td");
        const dateCell = document.createElement("td");

        nameCell.textContent = customer.full_name || "Customer";
        emailCell.textContent = customer.email || "—";

        pointsCell.textContent = customer.points;
        pointsCell.classList.add("customer-points");

        dateCell.textContent =
            new Date(customer.created_at).toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

        row.append(
            nameCell,
            emailCell,
            pointsCell,
            dateCell
        );

        customersTableBody.appendChild(row);

    });

}


// ==============================
// LOAD CUSTOMERS
// ==============================

async function loadCustomers() {

    try {

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            window.location.href = "login.html";
            return;
        }

        const { data, error } = await supabaseClient.rpc(
            "get_all_customers"
        );

        if (error) {
            throw error;
        }

        allCustomers = data || [];

        customersCount.textContent =
            `${allCustomers.length} ${
                allCustomers.length === 1 ? "customer" : "customers"
            }`;

        displayCustomers(allCustomers);

    } catch (error) {

        customersMessage.textContent =
            "Unable to load customers. Please try again later.";

        customersMessage.style.color = "#D9534F";

        console.error("Customer loading error:", error);

    }

}


// ==============================
// SEARCH CUSTOMERS
// ==============================

if (customersFilter) {

    customersFilter.addEventListener("input", function() {

        const searchValue = customersFilter.value
            .trim()
            .toLowerCase();

        const filteredCustomers = allCustomers.filter(function(customer) {

            const name = (customer.full_name || "").toLowerCase();
            const email = (customer.email || "").toLowerCase();

            return (
                name.includes(searchValue) ||
                email.includes(searchValue)
            );

        });

        displayCustomers(filteredCustomers);

    });

}


// Load customer directory

loadCustomers();
