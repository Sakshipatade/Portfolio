
// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close mobile menu after selecting a link

    document.querySelectorAll(".nav-links a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}


// =========================================
// ACTIVE NAVIGATION ON SCROLL
// =========================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

if (sections.length > 0 && navigationLinks.length > 0) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentSectionId = entry.target.id;

                    navigationLinks.forEach((link) => {

                        const linkTarget = link.getAttribute("href");

                        link.classList.toggle(
                            "active",
                            linkTarget === `#${currentSectionId}`
                        );

                    });

                }

            });

        },
        {
            root: null,
            rootMargin: "-25% 0px -65% 0px",
            threshold: 0
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

}
