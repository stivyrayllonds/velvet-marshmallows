
// ==============================
// SUPABASE CONNECTION
// ==============================

const SUPABASE_URL = "https://vxecjwfgfqjqcxbzrsns.supabase.co";
const SUPABASE_KEY = "sb_publishable_dDIY87dKvfeTOSu2R868WA_8KBSlX2X";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
