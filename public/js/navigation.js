
document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname.toLowerCase();

    const isAdmin = currentPage.includes("admin.html");
    const isStudent = currentPage.includes("student.html");

    // Only display the sidebar on dashboard pages.
    if (!isAdmin && !isStudent) return;

    const menuItems = isAdmin
        ? [
            { icon: "⌂", name: "Dashboard", link: "#overview" },
            { icon: "▤", name: "All Complaints", link: "#manageComplaints" },
            { icon: "▥", name: "Analytics", link: "#analytics" },
            { icon: "♙", name: "Staff Management", link: "#staffManagement" },
            { icon: "♧", name: "Registered Students", link: "#students" }
        ]
        : [
            { icon: "⌂", name: "Dashboard", link: "#overview" },
            { icon: "＋", name: "Submit Complaint", link: "#newComplaint" },
            { icon: "▤", name: "My Complaints", link: "#myComplaints" },
            { icon: "♧", name: "Notifications", link: "#notesCard" }
        ];

    const sidebar = document.createElement("aside");

    sidebar.className = "portal-sidebar";
    sidebar.id = "portalSidebar";

    sidebar.innerHTML = `
        <div class="portal-brand">
            <div class="brand-icon">✦</div>
            <div>
                HOSTELHUB
                <small>${isAdmin ? "ADMIN PANEL" : "STUDENT PORTAL"}</small>
            </div>
        </div>

        <div class="menu-heading">MAIN MENU</div>

        <nav class="portal-menu">
            ${menuItems.map(item => `
                <a href="${item.link}" class="portal-link">
                    <span class="menu-icon">${item.icon}</span>
                    ${item.name}
                </a>
            `).join("")}
        </nav>

        <div class="sidebar-bottom">
            <div class="help-box">
                <b>Need Help?</b>
                <p>Contact your hostel administration for assistance.</p>
            </div>

            <a href="/" class="portal-link home-link">
                <span class="menu-icon">⌂</span>
                Home Page
            </a>

            <button class="portal-logout" id="portalLogout">
                ↗ Logout
            </button>
        </div>
    `;

    document.body.prepend(sidebar);

    // Create mobile menu button.
    const toggle = document.createElement("button");

    toggle.className = "sidebar-toggle";
    toggle.id = "sidebarToggle";
    toggle.innerHTML = "☰";
    toggle.setAttribute("aria-label", "Toggle navigation");

    document.body.appendChild(toggle);

    toggle.addEventListener("click", function () {
        sidebar.classList.toggle("sidebar-open");
    });

    // Close sidebar after selecting a menu item.
    sidebar.querySelectorAll(".portal-link").forEach(link => {
        link.addEventListener("click", function () {
            sidebar.classList.remove("sidebar-open");
        });
    });

    // Highlight the selected menu item.
    const links = sidebar.querySelectorAll(
        ".portal-menu .portal-link"
    );

    function updateActiveLink() {
        const currentHash = window.location.hash || "#overview";

        links.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === currentHash
            );
        });
    }

    links.forEach(link => {
        link.addEventListener("click", updateActiveLink);
    });

    window.addEventListener("hashchange", updateActiveLink);
    updateActiveLink();

    // Use your existing logout function.
    document.getElementById("portalLogout").addEventListener(
        "click",
        function () {
            if (typeof logout === "function") {
                logout();
            } else {
                window.location.href = "login.html";
            }
        }
    );

});
