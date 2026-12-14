
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

document.querySelectorAll(".nav-links a, .nav-cta").forEach(link => {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

});


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll(
    "#home, #about, #services, #projects, #contact"
);

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ENQUIRY FORM VALIDATION

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
    }

    const formData = new FormData(enquiryForm);

    const enquiryDetails = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        company: formData.get("company"),
        project: formData.get("project"),
        location: formData.get("location"),
        message: formData.get("message")
    };

    // Temporary demonstration only.
    // Connect a backend or form service to receive real enquiries.
    console.log("Enquiry Details:", enquiryDetails);

    formStatus.textContent =
        "Your details have been validated. Please connect a form service to submit your enquiry.";

    formStatus.style.color = "#9A7536";

});
