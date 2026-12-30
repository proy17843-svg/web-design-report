// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    menuBtn.textContent = navMenu.classList.contains("active")
        ? "✕"
        : "☰";

});


// Close Menu After Clicking Link

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// Automatic Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(
    ".about-content, .project-card, .skill-item, .contact-content"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});