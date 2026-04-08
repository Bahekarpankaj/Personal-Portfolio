


function toggleSidebar() {
    let sidebar = document.getElementById("sidebar");
    let ham = document.querySelector(".ham");
    let reject = document.querySelector(".reject");

    // Toggle sidebar class
    sidebar.classList.toggle("sidebarGo");

    // Check sidebar open or close
    if (sidebar.classList.contains("sidebarGo")) {
        // Sidebar CLOSED
        ham.style.display = "inline";
        reject.style.display = "none";
    } else {
        // Sidebar OPEN
        ham.style.display = "none";
        reject.style.display = "inline";
    }
}