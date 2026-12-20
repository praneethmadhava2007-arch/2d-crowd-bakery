// ==========================================
// 1. SUPABASE CONFIGURATION
// ==========================================

const BAKERY_PROJECT_URL = "https://eppesnkwhjlxoaqcuffr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_8x5cbaISj3cgP7GL6GUcZQ_LI51fhGq";

const ADMIN_USER_ID = "8854c94c-aafe-40c5-8336-625e329917a8";

if (!window.supabase) {
    throw new Error("Supabase library not loaded.");
}

const supabaseClient = window.supabase.createClient(
    BAKERY_PROJECT_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const loginFeedback = document.getElementById("loginFeedback");

const logoutButton = document.getElementById("logoutButton");
const refreshButton = document.getElementById("refreshButton");

const suggestionsList = document.getElementById("suggestionsList");
const dashboardFeedback = document.getElementById("dashboardFeedback");


// ==========================================
// 3. SHOW DASHBOARD
// ==========================================

function showDashboard() {
    loginSection.hidden = true;
    dashboardSection.hidden = false;
}


// ==========================================
// 4. SHOW LOGIN
// ==========================================

function showLogin() {
    dashboardSection.hidden = true;
    loginSection.hidden = false;
}


// ==========================================
// 5. VERIFY ADMIN
// ==========================================

function isAdmin(user) {
    return user && user.id === ADMIN_USER_ID;
}


// ==========================================
// 6. ADMIN LOGIN
// ==========================================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    loginFeedback.textContent = "Logging in...";

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {

        loginFeedback.textContent =
            "Login failed. Check your email and password.";

        console.error(error);
        return;
    }

    if (!isAdmin(data.user)) {

        loginFeedback.textContent =
            "Access denied. You are not an authorised admin.";

        await supabaseClient.auth.signOut();

        return;
    }

    loginFeedback.textContent = "";

    showDashboard();

    await loadSuggestions();

});


// ==========================================
// 7. LOAD SUGGESTIONS
// ==========================================

async function loadSuggestions() {

    dashboardFeedback.textContent = "Loading suggestions...";

    suggestionsList.replaceChildren();

    const { data, error } = await supabaseClient
        .from("suggestions")
        .select("id, suggestion, status, created_at")
        .order("created_at", { ascending: false });

    if (error) {

        console.error("Error loading suggestions:", error);

        dashboardFeedback.textContent =
            "Unable to load suggestions. Please try again.";

        return;
    }

    dashboardFeedback.textContent = "";

    updateStatistics(data);

    if (!data || data.length === 0) {

        suggestionsList.textContent =
            "No suggestions have been submitted yet.";

        return;
    }

    data.forEach(function (item) {

        const card = document.createElement("div");

        card.className = "suggestion-card";

        // Suggestion details

        const details = document.createElement("div");

        const suggestionText = document.createElement("p");

        suggestionText.textContent = item.suggestion;

        const statusText = document.createElement("span");

        const currentStatus = (item.status || "pending").toLowerCase();

        statusText.className =
            `suggestion-status status-${currentStatus}`;

        statusText.textContent =
            currentStatus.toUpperCase();

        details.appendChild(suggestionText);
        details.appendChild(statusText);

        card.appendChild(details);


        // Admin action buttons

        const actions = document.createElement("div");

        actions.className = "suggestion-actions";


        // ADD BUTTON

        if (currentStatus !== "added") {

            const approveButton = document.createElement("button");

            approveButton.className = "approve-button";

            approveButton.textContent = "✓ Add";

            approveButton.addEventListener("click", function () {

                updateSuggestionStatus(item.id, "added");

            });

            actions.appendChild(approveButton);

        }


        // REJECT BUTTON

        if (currentStatus !== "rejected") {

            const rejectButton = document.createElement("button");

            rejectButton.className = "reject-button";

            rejectButton.textContent = "✕ Reject";

            rejectButton.addEventListener("click", function () {

                updateSuggestionStatus(item.id, "rejected");

            });

            actions.appendChild(rejectButton);

        }


        // RESET TO PENDING BUTTON

        if (currentStatus !== "pending") {

            const pendingButton = document.createElement("button");

            pendingButton.className = "pending-button";

            pendingButton.textContent = "↺ Reset to Pending";

            pendingButton.addEventListener("click", function () {

                updateSuggestionStatus(item.id, "pending");

            });

            actions.appendChild(pendingButton);

        }

        card.appendChild(actions);

        suggestionsList.appendChild(card);

    });

}


// ==========================================
// 8. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStatistics(suggestions) {

    document.getElementById("totalCount").textContent =
        suggestions.length;

    document.getElementById("pendingCount").textContent =
        suggestions.filter(item =>
            item.status === "pending"
        ).length;

    document.getElementById("approvedCount").textContent =
        suggestions.filter(item =>
            item.status === "added"
        ).length;

    document.getElementById("rejectedCount").textContent =
        suggestions.filter(item =>
            item.status === "rejected"
        ).length;

}


// ==========================================
// 9. UPDATE SUGGESTION STATUS
// ==========================================

async function updateSuggestionStatus(id, newStatus) {

    const validStatuses = ["pending", "added", "rejected"];

    if (!validStatuses.includes(newStatus)) {
        return;
    }

    // Verify current logged-in admin

    const { data: userData, error: userError } =
        await supabaseClient.auth.getUser();

    if (userError || !isAdmin(userData.user)) {

        dashboardFeedback.textContent =
            "Admin authentication required.";

        showLogin();

        return;
    }

    dashboardFeedback.textContent = "Updating suggestion...";

    const { data, error } = await supabaseClient
        .from("suggestions")
        .update({ status: newStatus })
        .eq("id", id)
        .select("id, status")
        .maybeSingle();

    if (error) {

        console.error("Update failed:", error);

        dashboardFeedback.textContent =
            "Unable to update suggestion. Check admin permissions.";

        return;
    }

    if (!data) {

        dashboardFeedback.textContent =
            "Suggestion was not updated. Check its current status and permissions.";

        return;
    }

    dashboardFeedback.textContent =
        newStatus === "added"
            ? "✓ Suggestion added successfully!"
            : newStatus === "rejected"
                ? "Suggestion rejected."
                : "Suggestion moved back to pending.";

    await loadSuggestions();

}


// ==========================================
// 10. REFRESH DASHBOARD
// ==========================================

refreshButton.addEventListener("click", loadSuggestions);


// ==========================================
// 11. ADMIN LOGOUT
// ==========================================

logoutButton.addEventListener("click", async function () {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {

        dashboardFeedback.textContent =
            "Unable to log out. Try again.";

        return;
    }

    loginForm.reset();

    loginFeedback.textContent = "";

    showLogin();

});


// ==========================================
// 12. CHECK EXISTING LOGIN SESSION
// ==========================================

async function checkExistingSession() {

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {

        console.error(error);

        showLogin();

        return;
    }

    const user = data.session?.user;

    if (user && isAdmin(user)) {

        showDashboard();

        await loadSuggestions();

    } else {

        showLogin();

    }

}

checkExistingSession();