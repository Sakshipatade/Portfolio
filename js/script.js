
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



// Blog article data
const blogArticles = {
    "fastapi-blog": {
        category: "BACKEND DEVELOPMENT",
        title: "Building REST APIs with FastAPI",
        description: `
            REST APIs allow different applications to communicate
            through HTTP requests and responses. FastAPI provides
            a Python framework for building these APIs.
        `
    },

    "sqlalchemy-blog": {
        category: "DATABASE",
        title: "Working with SQLAlchemy ORM",
        description: `
            SQLAlchemy ORM allows developers to work with relational
            databases through Python classes and objects instead
            of writing every database operation manually.
        `
    },

    "jwt-blog": {
        category: "AUTHENTICATION",
        title: "Implementing JWT Authentication",
        description: `
            Token-based authentication provides a way for clients
            to authenticate requests to protected backend endpoints.
        `
    }
};


// Get blog elements
const blogCards = document.querySelector(".blogs-grid");
const articleContainer = document.getElementById(
    "blog-article-container"
);
const articleContent = document.getElementById("blog-article");
const backButton = document.getElementById("back-to-blogs");


// Open selected article
document.querySelectorAll(".read-blog").forEach((button) => {

    button.addEventListener("click", () => {

        const articleId = button.dataset.blog;
        const article = blogArticles[articleId];

        if (!article) return;

        articleContent.innerHTML = `
            <p class="article-category">${article.category}</p>

            <h2>${article.title}</h2>

            <p>${article.description}</p>

            <h3>Introduction</h3>

            <p>
                This article will explore the concepts, implementation,
                and practical experience behind this technology.
            </p>

            <p class="article-note">
                Detailed implementation examples and code snippets
                will be added after reviewing the corresponding
                project code.
            </p>
        `;

        blogCards.hidden = true;
        articleContainer.hidden = false;

        articleContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// Return to blog cards
backButton.addEventListener("click", () => {

    articleContainer.hidden = true;
    blogCards.hidden = false;

    document.getElementById("blogs").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


