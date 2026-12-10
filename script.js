
// ==========================================
// LEADFLOW - LEAD MANAGEMENT SYSTEM
// ==========================================

const STORAGE = {
    leads: "leadflow_leads",
    followups: "leadflow_followups",
    users: "leadflow_users",
    currentUser: "leadflow_current_user",
    theme: "leadflow_theme"
};

const STATUSES = ["New", "Contacted", "Qualified", "Lost", "Converted"];

const $ = (id) => document.getElementById(id);

function loadData(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(date) {
    if (!date) return "-";
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
}

function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// ==========================================
// INITIAL DATA
// ==========================================

let leads = loadData(STORAGE.leads, null);
let followups = loadData(STORAGE.followups, []);
let users = loadData(STORAGE.users, []);
let currentUser = loadData(STORAGE.currentUser, null);
let authMode = "login";

if (!leads) {
    const today = new Date().toISOString().slice(0, 10);

    leads = [
        {
            id: makeId(),
            name: "Arun Kumar",
            email: "arun@example.com",
            phone: "9876543210",
            company: "BrightTech Solutions",
            job: "Manager",
            source: "Website",
            status: "New",
            value: 45000,
            notes: "Interested in the premium service package.",
            createdAt: today,
            activities: [{ text: "Lead created", date: new Date().toISOString() }]
        },
        {
            id: makeId(),
            name: "Priya Sharma",
            email: "priya@example.com",
            phone: "9876501234",
            company: "NextGen Digital",
            job: "Marketing Head",
            source: "Referral",
            status: "Contacted",
            value: 65000,
            notes: "Requested a product demonstration.",
            createdAt: today,
            activities: [{ text: "Lead created", date: new Date().toISOString() }]
        },
        {
            id: makeId(),
            name: "Rahul Raj",
            email: "rahul@example.com",
            phone: "9988776655",
            company: "SmartWorks",
            job: "Director",
            source: "Social Media",
            status: "Qualified",
            value: 90000,
            notes: "Budget and requirements discussed.",
            createdAt: today,
            activities: [{ text: "Lead created", date: new Date().toISOString() }]
        },
        {
            id: makeId(),
            name: "Meena Devi",
            email: "meena@example.com",
            phone: "9123456780",
            company: "Creative Hub",
            job: "Founder",
            source: "Email Campaign",
            status: "Lost",
            value: 30000,
            notes: "Not interested at the moment.",
            createdAt: today,
            activities: [{ text: "Lead created", date: new Date().toISOString() }]
        },
        {
            id: makeId(),
            name: "Vijay Kumar",
            email: "vijay@example.com",
            phone: "9000012345",
            company: "V Connect",
            job: "Owner",
            source: "Advertisement",
            status: "Converted",
            value: 120000,
            notes: "Successfully converted into a customer.",
            createdAt: today,
            activities: [{ text: "Lead created", date: new Date().toISOString() }]
        }
    ];

    saveData(STORAGE.leads, leads);
}

// ==========================================
// DATA HELPERS
// ==========================================

function persistLeads() {
    saveData(STORAGE.leads, leads);
}

function persistFollowups() {
    saveData(STORAGE.followups, followups);
}

function getLead(id) {
    return leads.find(lead => lead.id === id);
}

function addActivity(lead, text) {
    if (!lead.activities) lead.activities = [];

    lead.activities.unshift({
        text,
        date: new Date().toISOString()
    });
}

function calculateScore(lead) {
    let score = 0;

    // Contact information completeness
    if (lead.name && lead.email) score += 20;
    if (lead.phone) score += 20;

    // Company information
    if (lead.company) score += 15;

    // Lead source quality
    if (lead.source === "Referral") score += 20;
    else if (lead.source === "Website") score += 15;
    else if (lead.source === "Advertisement") score += 10;
    else score += 5;

    // Potential value
    if (Number(lead.value) >= 50000) score += 15;
    else if (Number(lead.value) > 0) score += 10;

    // Sales progress
    if (lead.status === "Qualified") score += 10;
    if (lead.status === "Converted") score += 10;

    return Math.min(score, 100);
}

function statusClass(status) {
    return "status-" + status.toLowerCase();
}

function statusBadge(status) {
    return `<span class="status ${statusClass(status)}">${escapeHTML(status)}</span>`;
}

function emptyRow(columns, message) {
    return `<tr><td colspan="${columns}" class="empty-state">${escapeHTML(message)}</td></tr>`;
}

// ==========================================
// AUTHENTICATION SIMULATION
// ==========================================

function updateAuthScreen() {
    $("authTitle").textContent = authMode === "login" ? "Welcome Back" : "Create Account";
    $("authSubmit").textContent = authMode === "login" ? "Login" : "Register";
    $("authSwitchText").textContent = authMode === "login"
        ? "Don't have an account?"
        : "Already have an account?";
    $("authSwitch").textContent = authMode === "login" ? "Register" : "Login";
    $("registerNameGroup").classList.toggle("hidden", authMode === "login");
    $("authName").required = authMode === "register";
}

$("authSwitch").addEventListener("click", event => {
    event.preventDefault();
    authMode = authMode === "login" ? "register" : "login";
    $("authForm").reset();
    updateAuthScreen();
});

$("authForm").addEventListener("submit", event => {
    event.preventDefault();

    const email = $("authEmail").value.trim().toLowerCase();
    const password = $("authPassword").value;
    const name = $("authName").value.trim();

    if (authMode === "register") {
        if (users.some(user => user.email === email)) {
            showToast("An account with this email already exists.");
            return;
        }

        const user = {
            id: makeId(),
            name,
            email,
            password,
            type: "Demo User"
        };

        users.push(user);
        saveData(STORAGE.users, users);
        currentUser = { id: user.id, name: user.name, email: user.email };
        saveData(STORAGE.currentUser, currentUser);

        showToast("Registration successful!");
    } else {
        const user = users.find(item =>
            item.email === email && item.password === password
        );

        if (!user) {
            showToast("Invalid email or password.");
            return;
        }

        currentUser = { id: user.id, name: user.name, email: user.email };
        saveData(STORAGE.currentUser, currentUser);
        showToast("Login successful!");
    }

    $("authForm").reset();
    startApplication();
});

function startApplication() {
    if (!currentUser) {
        $("authScreen").classList.remove("hidden");
        $("app").classList.add("hidden");
        return;
    }

    $("authScreen").classList.add("hidden");
    $("app").classList.remove("hidden");

    updateUserDisplay();
    renderAll();
    showPage("dashboard");
}

function updateUserDisplay() {
    $("topUserName").textContent = currentUser.name;
    $("topUserEmail").textContent = currentUser.email;
    $("topAvatar").textContent = currentUser.name.charAt(0).toUpperCase();

    $("profileName").value = currentUser.name;
    $("profileEmail").value = currentUser.email;
}

$("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    localStorage.removeItem(STORAGE.currentUser);
    $("app").classList.add("hidden");
    $("authScreen").classList.remove("hidden");
    authMode = "login";
    updateAuthScreen();
    showToast("Logged out successfully.");
});

// ==========================================
// NAVIGATION
// ==========================================

const pageInfo = {
    dashboard: ["Dashboard", "Overview of your sales activity"],
    leads: ["Lead List", "Search and manage all your leads"],
    addLead: ["Add Lead", "Create or edit a lead"],
    kanban: ["Kanban Board", "Track your sales pipeline"],
    followups: ["Follow-ups", "Manage scheduled activities"],
    conversion: ["Lead Conversion", "Convert qualified leads into customers"],
    reports: ["Reports", "Analyze lead performance"],
    users: ["User Management", "Manage your demo account"]
};

function showPage(pageId) {
    if (!$(pageId)) return;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    $(pageId).classList.add("active");

    document.querySelectorAll(".nav-link[data-page]").forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageId);
    });

    $("pageHeading").textContent = pageInfo[pageId][0];
    $("pageSubheading").textContent = pageInfo[pageId][1];

    $("sidebar").classList.remove("open");

    if (pageId === "addLead" && !$("editLeadId").value) {
        resetLeadForm();
    }

    renderAll();
}

document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.goto);
    });
});

$("menuToggle").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
});

// ==========================================
// LEAD SCORING
// ==========================================

function getScoreLabel(score) {
    if (score >= 75) return "High";
    if (score >= 45) return "Medium";
    return "Low";
}

// ==========================================
// ADD AND EDIT LEADS
// ==========================================

function resetLeadForm() {
    $("leadForm").reset();
    $("editLeadId").value = "";
    $("leadFormHeading").textContent = "Add New Lead";
    $("saveLeadBtn").textContent = "Save Lead";
    $("leadStatus").value = "New";
}

$("cancelLeadForm").addEventListener("click", () => {
    resetLeadForm();
    showPage("leads");
});

$("leadForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = $("editLeadId").value;
    const email = $("leadEmail").value.trim().toLowerCase();

    const duplicate = leads.some(lead =>
        lead.email.toLowerCase() === email && lead.id !== id
    );

    if (duplicate) {
        showToast("A lead with this email already exists.");
        return;
    }

    const existing = id ? getLead(id) : null;

    const leadData = {
        id: id || makeId(),
        name: $("leadName").value.trim(),
        email,
        phone: $("leadPhone").value.trim(),
        company: $("leadCompany").value.trim(),
        job: $("leadJob").value.trim(),
        source: $("leadSource").value,
        status: $("leadStatus").value,
        value: Number($("leadValue").value || 0),
        notes: $("leadNotes").value.trim(),
        createdAt: existing ? existing.createdAt : new Date().toISOString().slice(0, 10),
        activities: existing ? existing.activities || [] : []
    };

    if (existing) {
        const changed = existing.status !== leadData.status;
        Object.assign(existing, leadData);

        addActivity(existing, "Lead information updated");

        if (changed) {
            addActivity(existing, `Status changed to ${leadData.status}`);
        }

        showToast("Lead updated successfully!");
    } else {
        addActivity(leadData, "Lead created");
        leads.unshift(leadData);
        showToast("Lead added successfully!");
    }

    persistLeads();
    resetLeadForm();
    renderAll();
    showPage("leads");
});

function editLead(id) {
    const lead = getLead(id);
    if (!lead) return;

    $("editLeadId").value = lead.id;
    $("leadName").value = lead.name;
    $("leadEmail").value = lead.email;
    $("leadPhone").value = lead.phone;
    $("leadCompany").value = lead.company || "";
    $("leadJob").value = lead.job || "";
    $("leadSource").value = lead.source;
    $("leadStatus").value = lead.status;
    $("leadValue").value = lead.value || "";
    $("leadNotes").value = lead.notes || "";

    $("leadFormHeading").textContent = "Edit Lead";
    $("saveLeadBtn").textContent = "Update Lead";

    showPage("addLead");
}

function deleteLead(id) {
    const lead = getLead(id);
    if (!lead) return;

    if (!confirm(`Delete the lead "${lead.name}"? This cannot be undone.`)) return;

    leads = leads.filter(item => item.id !== id);
    followups = followups.filter(item => item.leadId !== id);

    persistLeads();
    persistFollowups();
    renderAll();
    showToast("Lead deleted successfully.");
}

// ==========================================
// LEAD STATUS UPDATES
// ==========================================

function updateLeadStatus(id, newStatus) {
    const lead = getLead(id);
    if (!lead || !STATUSES.includes(newStatus)) return;

    const oldStatus = lead.status;
    lead.status = newStatus;

    addActivity(lead, `Status changed from ${oldStatus} to ${newStatus}`);

    persistLeads();
    renderAll();
    showToast(`Lead moved to ${newStatus}.`);
}

// ==========================================
// LEAD LIST: SEARCH, FILTER, SORT
// ==========================================

function getFilteredLeads() {
    const search = $("leadSearch").value.toLowerCase().trim();
    const status = $("statusFilter").value;
    const source = $("sourceFilter").value;
    const sort = $("sortLeads").value;

    let result = leads.filter(lead => {
        const searchable = [
            lead.name,
            lead.email,
            lead.company,
            lead.phone
        ].join(" ").toLowerCase();

        return searchable.includes(search) &&
            (!status || lead.status === status) &&
            (!source || lead.source === source);
    });

    if (sort === "newest") {
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === "oldest") {
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === "name") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "score") {
        result.sort((a, b) => calculateScore(b) - calculateScore(a));
    }

    return result;
}

["leadSearch", "statusFilter", "sourceFilter", "sortLeads"].forEach(id => {
    $(id).addEventListener(id === "leadSearch" ? "input" : "change", renderLeadTable);
});

function renderLeadTable() {
    const result = getFilteredLeads();

    $("leadCount").textContent = `Showing ${result.length} of ${leads.length} leads`;

    if (!result.length) {
        $("leadsTable").innerHTML = emptyRow(7, "No leads found. Try changing your search or filters.");
        return;
    }

    $("leadsTable").innerHTML = result.map(lead => {
        const score = calculateScore(lead);

        return `
            <tr>
                <td>
                    <strong>${escapeHTML(lead.name)}</strong><br>
                    <span class="muted">${escapeHTML(lead.email)}</span>
                </td>
                <td>${escapeHTML(lead.company || "-")}</td>
                <td>${escapeHTML(lead.source)}</td>
                <td>${statusBadge(lead.status)}</td>
                <td><strong>${score}</strong> <span class="muted">${getScoreLabel(score)}</span></td>
                <td>${formatDate(lead.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="icon-button" title="View" data-action="view" data-id="${lead.id}">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="icon-button" title="Edit" data-action="edit" data-id="${lead.id}">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="icon-button delete" title="Delete" data-action="delete" data-id="${lead.id}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

$("leadsTable").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "view") viewLead(id);
    if (action === "edit") editLead(id);
    if (action === "delete") deleteLead(id);
});

// ==========================================
// LEAD DETAIL VIEW AND ACTIVITY TIMELINE
// ==========================================

function viewLead(id) {
    const lead = getLead(id);
    if (!lead) return;

    const score = calculateScore(lead);

    const activities = (lead.activities || []).map(activity => `
        <div class="timeline-item">
            <strong>${escapeHTML(activity.text)}</strong>
            <p>${new Date(activity.date).toLocaleString("en-IN")}</p>
        </div>
    `).join("");

    $("leadDetailContent").innerHTML = `
        <h2>${escapeHTML(lead.name)}</h2>
        <p>${escapeHTML(lead.company || "No company specified")}</p>
        ${statusBadge(lead.status)}

        <div class="detail-grid">
            <div class="detail-item">
                <small>Email</small>
                <strong>${escapeHTML(lead.email)}</strong>
            </div>
            <div class="detail-item">
                <small>Phone</small>
                <strong>${escapeHTML(lead.phone)}</strong>
            </div>
            <div class="detail-item">
                <small>Job Title</small>
                <strong>${escapeHTML(lead.job || "-")}</strong>
            </div>
            <div class="detail-item">
                <small>Lead Source</small>
                <strong>${escapeHTML(lead.source)}</strong>
            </div>
            <div class="detail-item">
                <small>Estimated Value</small>
                <strong>${money(lead.value)}</strong>
            </div>
            <div class="detail-item">
                <small>Lead Score</small>
                <strong>${score}/100 (${getScoreLabel(score)})</strong>
            </div>
        </div>

        <h3>Notes</h3>
        <p>${escapeHTML(lead.notes || "No notes added.")}</p>

        <div class="form-actions">
            <button class="btn btn-light" id="simulateEmailBtn">
                <i class="fa-solid fa-envelope"></i> Simulate Email
            </button>
            <button class="btn btn-light" id="simulateSmsBtn">
                <i class="fa-solid fa-comment"></i> Simulate SMS
            </button>
            <button class="btn btn-primary" id="detailEditBtn">
                <i class="fa-solid fa-pen"></i> Edit Lead
            </button>
        </div>

        <h3 style="margin:25px 0 18px;">Activity Timeline</h3>
        <div>${activities || '<p>No activities recorded.</p>'}</div>
    `;

    $("detailModal").classList.remove("hidden");

    $("detailEditBtn").addEventListener("click", () => {
        closeModal("detailModal");
        editLead(id);
    });

    $("simulateEmailBtn").addEventListener("click", () => {
        addActivity(lead, "Email communication simulated");
        persistLeads();
        closeModal("detailModal");
        renderAll();
        showToast(`Demo email action recorded for ${lead.name}. No email was sent.`);
    });

    $("simulateSmsBtn").addEventListener("click", () => {
        addActivity(lead, "SMS communication simulated");
        persistLeads();
        closeModal("detailModal");
        renderAll();
        showToast(`Demo SMS action recorded for ${lead.name}. No SMS was sent.`);
    });
}

// ==========================================
// KANBAN BOARD
// ==========================================

function renderKanban() {
    $("kanbanBoard").innerHTML = STATUSES.map(status => {
        const group = leads.filter(lead => lead.status === status);

        return `
            <div class="kanban-column">
                <div class="kanban-title">
                    <span>${status}</span>
                    <span class="kanban-count">${group.length}</span>
                </div>

                ${group.length ? group.map(lead => `
                    <div class="kanban-card">
                        <h4>${escapeHTML(lead.name)}</h4>
                        <p>${escapeHTML(lead.company || lead.email)}</p>
                        <p>Value: ${money(lead.value)}</p>
                        <p>Score: ${calculateScore(lead)}/100</p>
                        <select data-kanban-id="${lead.id}" aria-label="Change lead status">
                            ${STATUSES.map(option => `
                                <option ${option === status ? "selected" : ""}>${option}</option>
                            `).join("")}
                        </select>
                        <button class="btn btn-light btn-small" style="margin-top:8px;width:100%;" data-view-kanban="${lead.id}">
                            View Details
                        </button>
                    </div>
                `).join("") : '<div class="empty-state">No leads</div>'}
            </div>
        `;
    }).join("");
}

$("kanbanBoard").addEventListener("change", event => {
    if (event.target.dataset.kanbanId) {
        updateLeadStatus(event.target.dataset.kanbanId, event.target.value);
    }
});

$("kanbanBoard").addEventListener("click", event => {
    const button = event.target.closest("[data-view-kanban]");
    if (button) viewLead(button.dataset.viewKanban);
});

// ==========================================
// FOLLOW-UP SCHEDULER
// ==========================================

function updateFollowupLeadOptions() {
    const select = $("followupLead");
    const previous = select.value;

    select.innerHTML = `<option value="">Select a lead</option>` +
        leads.filter(lead => lead.status !== "Converted").map(lead => `
            <option value="${lead.id}">${escapeHTML(lead.name)} (${escapeHTML(lead.company || "No company")})</option>
        `).join("");

    if (leads.some(lead => lead.id === previous)) {
        select.value = previous;
    }
}

$("followupForm").addEventListener("submit", event => {
    event.preventDefault();

    const lead = getLead($("followupLead").value);
    if (!lead) {
        showToast("Please select a valid lead.");
        return;
    }

    const date = $("followupDate").value;
    const time = $("followupTime").value;

    if (new Date(`${date}T${time}`) < new Date()) {
        showToast("Please choose a future date and time.");
        return;
    }

    const item = {
        id: makeId(),
        leadId: lead.id,
        type: $("followupType").value,
        date,
        time,
        notes: $("followupNotes").value.trim(),
        completed: false
    };

    followups.push(item);
    persistFollowups();

    addActivity(lead, `${item.type} follow-up scheduled for ${formatDate(date)} at ${time}`);
    persistLeads();

    $("followupForm").reset();
    renderAll();
    showToast("Follow-up scheduled successfully!");
});

function renderFollowups() {
    const filter = $("followupFilter").value;

    let items = [...followups];

    if (filter === "pending") {
        items = items.filter(item => !item.completed);
    } else if (filter === "completed") {
        items = items.filter(item => item.completed);
    }

    items.sort((a, b) =>
        new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
    );

    if (!items.length) {
        $("followupList").innerHTML = '<div class="empty-state">No follow-up activities found.</div>';
        return;
    }

    $("followupList").innerHTML = items.map(item => {
        const lead = getLead(item.leadId);
        const leadName = lead ? lead.name : "Deleted lead";

        return `
            <div class="activity-item">
                <div>
                    <h4>${escapeHTML(item.type)} - ${escapeHTML(leadName)}</h4>
                    <p>${formatDate(item.date)} at ${escapeHTML(item.time)}</p>
                    <p>${escapeHTML(item.notes || "No additional notes")}</p>
                    <span class="status ${item.completed ? "status-converted" : "status-contacted"}">
                        ${item.completed ? "Completed" : "Pending"}
                    </span>
                </div>
                <div class="action-buttons">
                    ${!item.completed ? `
                        <button class="btn btn-primary btn-small" data-complete-followup="${item.id}">
                            Mark Complete
                        </button>
                    ` : ""}
                    <button class="icon-button delete" data-delete-followup="${item.id}" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

$("followupFilter").addEventListener("change", renderFollowups);

$("followupList").addEventListener("click", event => {
    const completeButton = event.target.closest("[data-complete-followup]");
    const deleteButton = event.target.closest("[data-delete-followup]");

    if (completeButton) {
        const item = followups.find(f => f.id === completeButton.dataset.completeFollowup);
        if (!item) return;

        item.completed = true;

        const lead = getLead(item.leadId);
        if (lead) {
            addActivity(lead, `${item.type} follow-up completed`);
            persistLeads();
        }

        persistFollowups();
        renderAll();
        showToast("Follow-up marked as completed.");
    }

    if (deleteButton) {
        if (!confirm("Delete this follow-up?")) return;

        followups = followups.filter(f => f.id !== deleteButton.dataset.deleteFollowup);
        persistFollowups();
        renderAll();
        showToast("Follow-up deleted.");
    }
});

// ==========================================
// LEAD CONVERSION
// ==========================================

function renderConversion() {
    const qualified = leads.filter(lead => lead.status === "Qualified");

    $("conversionTable").innerHTML = qualified.length
        ? qualified.map(lead => `
            <tr>
                <td><strong>${escapeHTML(lead.name)}</strong></td>
                <td>${escapeHTML(lead.company || "-")}</td>
                <td>${escapeHTML(lead.email)}</td>
                <td>${money(lead.value)}</td>
                <td>
                    <button class="btn btn-primary btn-small" data-convert="${lead.id}">
                        Convert to Customer
                    </button>
                </td>
            </tr>
        `).join("")
        : emptyRow(5, "No qualified leads available for conversion.");

    const customers = leads.filter(lead => lead.status === "Converted");

    $("customerList").innerHTML = customers.length
        ? customers.map(lead => `
            <div class="customer-card">
                <h4><i class="fa-solid fa-circle-check" style="color:var(--primary);"></i> ${escapeHTML(lead.name)}</h4>
                <p>${escapeHTML(lead.company || "No company")}</p>
                <p>${escapeHTML(lead.email)}</p>
                <p>Value: ${money(lead.value)}</p>
            </div>
        `).join("")
        : '<div class="empty-state">No converted customers yet.</div>';
}

$("conversionTable").addEventListener("click", event => {
    const button = event.target.closest("[data-convert]");
    if (!button) return;

    const lead = getLead(button.dataset.convert);
    if (!lead || lead.status !== "Qualified") return;

    $("convertLeadId").value = lead.id;
    $("convertLeadName").textContent = lead.name;
    $("convertModal").classList.remove("hidden");
});

$("confirmConvertBtn").addEventListener("click", () => {
    const lead = getLead($("convertLeadId").value);

    if (!lead || lead.status !== "Qualified") {
        closeModal("convertModal");
        return;
    }

    lead.status = "Converted";
    addActivity(lead, "Lead successfully converted into a customer");

    persistLeads();
    closeModal("convertModal");
    renderAll();
    showToast(`${lead.name} converted into a customer!`);
});

// ==========================================
// CHARTS AND REPORTS
// ==========================================

function renderBarChart(containerId, entries) {
    const total = entries.reduce((sum, item) => sum + item.count, 0);

    if (!total) {
        $(containerId).innerHTML = '<div class="empty-state">No data available yet.</div>';
        return;
    }

    $(containerId).innerHTML = entries.map(item => {
        const percent = (item.count / total) * 100;

        return `
            <div class="chart-row">
                <span>${escapeHTML(item.label)}</span>
                <div class="chart-track">
                    <div class="chart-fill" style="width:${percent}%;"></div>
                </div>
                <strong>${item.count}</strong>
            </div>
        `;
    }).join("");
}

function getStatusCounts() {
    return STATUSES.map(status => ({
        label: status,
        count: leads.filter(lead => lead.status === status).length
    }));
}

function getSourceCounts() {
    const sources = ["Website", "Social Media", "Referral", "Email Campaign", "Advertisement", "Other"];

    return sources.map(source => ({
        label: source,
        count: leads.filter(lead => lead.source === source).length
    }));
}

function renderDashboard() {
    const total = leads.length;
    const converted = leads.filter(lead => lead.status === "Converted").length;
    const conversionRate = total ? Math.round((converted / total) * 100) : 0;

    $("totalLeads").textContent = total;
    $("contactedLeads").textContent = leads.filter(lead => lead.status === "Contacted").length;
    $("qualifiedLeads").textContent = leads.filter(lead => lead.status === "Qualified").length;
    $("convertedLeads").textContent = converted;
    $("lostLeads").textContent = leads.filter(lead => lead.status === "Lost").length;
    $("conversionRate").textContent = conversionRate + "%";
    $("pendingFollowups").textContent = followups.filter(item => !item.completed).length;

    renderBarChart("pipelineChart", getStatusCounts());
    renderBarChart("sourceChart", getSourceCounts());

    const recent = [...leads]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    $("recentLeadsTable").innerHTML = recent.length
        ? recent.map(lead => `
            <tr>
                <td><strong>${escapeHTML(lead.name)}</strong></td>
                <td>${escapeHTML(lead.email)}</td>
                <td>${escapeHTML(lead.source)}</td>
                <td>${statusBadge(lead.status)}</td>
                <td>${calculateScore(lead)}/100</td>
            </tr>
        `).join("")
        : emptyRow(5, "No leads added yet.");
}

function renderReports() {
    const total = leads.length;
    const converted = leads.filter(lead => lead.status === "Converted").length;
    const rate = total ? Math.round(converted / total * 100) : 0;

    $("reportTotal").textContent = total;
    $("reportRate").textContent = rate + "%";
    $("reportQualified").textContent = leads.filter(lead => lead.status === "Qualified").length;
    $("reportLost").textContent = leads.filter(lead => lead.status === "Lost").length;

    const statusCounts = getStatusCounts();

    renderBarChart("reportStatusChart", statusCounts);
    renderBarChart("reportSourceChart", getSourceCounts());

    $("reportTable").innerHTML = statusCounts.map(item => {
        const percentage = total ? Math.round(item.count / total * 100) : 0;

        return `
            <tr>
                <td>${statusBadge(item.label)}</td>
                <td>${item.count}</td>
                <td>${percentage}%</td>
            </tr>
        `;
    }).join("");
}

// ==========================================
// CSV EXPORT
// ==========================================

function downloadCSV(filename, rows) {
    const csv = rows.map(row =>
        row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

function exportLeadsCSV() {
    const rows = [
        ["Name", "Email", "Phone", "Company", "Job Title", "Source", "Status", "Estimated Value", "Lead Score", "Created Date", "Notes"],
        ...getFilteredLeads().map(lead => [
            lead.name,
            lead.email,
            lead.phone,
            lead.company,
            lead.job,
            lead.source,
            lead.status,
            lead.value,
            calculateScore(lead),
            lead.createdAt,
            lead.notes
        ])
    ];

    downloadCSV("leadflow-leads.csv", rows);
    showToast("Lead CSV exported successfully.");
}

$("exportCsvBtn").addEventListener("click", exportLeadsCSV);

$("reportExportBtn").addEventListener("click", () => {
    const rows = [
        ["Report", "Count", "Percentage"],
        ...getStatusCounts().map(item => [
            item.label,
            item.count,
            leads.length ? Math.round(item.count / leads.length * 100) + "%" : "0%"
        ]),
        [],
        ["Lead Source", "Count"],
        ...getSourceCounts().map(item => [item.label, item.count])
    ];

    downloadCSV("leadflow-report.csv", rows);
    showToast("Report exported successfully.");
});

// ==========================================
// USER MANAGEMENT
// ==========================================

$("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("profileName").value.trim();
    const email = $("profileEmail").value.trim().toLowerCase();

    if (!name || !email) {
        showToast("Please fill in your name and email.");
        return;
    }

    const duplicate = users.some(user =>
        user.email === email && user.id !== currentUser.id
    );

    if (duplicate) {
        showToast("This email is already used by another account.");
        return;
    }

    const user = users.find(item => item.id === currentUser.id);

    if (user) {
        user.name = name;
        user.email = email;
        saveData(STORAGE.users, users);
    }

    currentUser.name = name;
    currentUser.email = email;
    saveData(STORAGE.currentUser, currentUser);

    updateUserDisplay();
    renderUsers();
    showToast("Profile updated successfully.");
});

function renderUsers() {
    $("usersTable").innerHTML = users.length
        ? users.map(user => `
            <tr>
                <td>${escapeHTML(user.name)}</td>
                <td>${escapeHTML(user.email)}</td>
                <td>${user.id === currentUser?.id ? "Current User" : "Demo User"}</td>
            </tr>
        `).join("")
        : emptyRow(3, "No registered users.");
}

// ==========================================
// DARK MODE
// ==========================================

function applyTheme() {
    const dark = localStorage.getItem(STORAGE.theme) === "dark";
    document.body.classList.toggle("dark", dark);

    $("themeToggle").innerHTML = dark
        ? '<i class="fa-solid fa-sun"></i> Light Mode'
        : '<i class="fa-solid fa-moon"></i> Dark Mode';
}

$("themeToggle").addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");

    localStorage.setItem(STORAGE.theme, dark ? "dark" : "light");
    applyTheme();
});

// ==========================================
// MODAL HELPERS
// ==========================================

function closeModal(id) {
    $(id).classList.add("hidden");
}

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        closeModal(button.dataset.close);
    });
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });
});

// ==========================================
// RENDER ALL MODULES
// ==========================================

function renderAll() {
    if (!currentUser) return;

    renderDashboard();
    renderLeadTable();
    renderKanban();
    updateFollowupLeadOptions();
    renderFollowups();
    renderConversion();
    renderReports();
    renderUsers();
}

// ==========================================
// APPLICATION STARTUP
// ==========================================

function initializeApplication() {
    applyTheme();
    updateAuthScreen();

    // Set the earliest selectable follow-up date to today.
    $("followupDate").min = new Date().toISOString().slice(0, 10);

    startApplication();
}

initializeApplication();
