
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after selecting a navigation link
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// // Contact Form
// const contactForm = document.getElementById("contact-form");

// contactForm.addEventListener("submit", (event) => {
//     event.preventDefault();

//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const message = document.getElementById("message").value.trim();

//     const subject = encodeURIComponent(`Portfolio Contact - ${name}`);

//     const body = encodeURIComponent(
//         `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
//     );

//     const mailtoLink =
//         `mailto:sakshivpatade@gmail.com?subject=${subject}&body=${body}`;

//     window.location.href = mailtoLink;
// });
