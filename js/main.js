const menuToggle = document.getElementById("dcMenuToggle");
const navMenu = document.getElementById("dcNavMenu");

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when clicking links
document.querySelectorAll(".dc-nav-links a")
.forEach(link => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
    });
});