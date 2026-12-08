
// ==============================
// STAFF NAVIGATION LINK
// ==============================

async function updateStaffLink() {

    const staffLink = document.querySelector(".staff-link");

    if (!staffLink) {
        return;
    }

    try {

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError || !sessionData.session) {
            staffLink.hidden = true;
            return;
        }

        const { data: isStaff, error: staffError } =
            await supabaseClient.rpc("is_staff");

        if (staffError) {
            throw staffError;
        }

        staffLink.hidden = !isStaff;

    } catch (error) {

        staffLink.hidden = true;

        console.error("Staff link error:", error);

    }

}

updateStaffLink();
