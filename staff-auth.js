
// ==============================
// STAFF PAGE AUTHENTICATION
// ==============================

async function checkStaffAccess() {

    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        window.location.href = "login.html";
        return;
    }

    const { data: isStaff, error: staffError } =
        await supabaseClient.rpc("is_staff");

    if (staffError || !isStaff) {
        alert("Access denied. Staff members only.");
        window.location.href = "index.html";
        return;
    }

    console.log("Staff access granted!");

}

checkStaffAccess();
