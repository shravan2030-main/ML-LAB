/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});


/* =========================
   CAR FILTERING
========================= */

const brandFilter = document.getElementById("brandFilter");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");

const searchBtn = document.getElementById("searchBtn");

const carCards = document.querySelectorAll(".car-card");

const carCount = document.getElementById("carCount");
const noResults = document.getElementById("noResults");


function filterCars() {

    const selectedBrand = brandFilter.value;
    const selectedType = typeFilter.value;
    const selectedPrice = priceFilter.value;

    let visibleCars = 0;


    carCards.forEach(card => {

        const brand = card.dataset.brand;
        const type = card.dataset.type;
        const price = Number(card.dataset.price);


        const brandMatch =
            selectedBrand === "all" ||
            brand === selectedBrand;


        const typeMatch =
            selectedType === "all" ||
            type === selectedType;


        const priceMatch =
            selectedPrice === "all" ||
            price <= Number(selectedPrice);


        if (brandMatch && typeMatch && priceMatch) {

            card.style.display = "block";

            visibleCars++;

        } else {

            card.style.display = "none";

        }

    });


    carCount.textContent =
        `${visibleCars} ${visibleCars === 1 ? "Car" : "Cars"}`;


    if (visibleCars === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


searchBtn.addEventListener("click", filterCars);

brandFilter.addEventListener("change", filterCars);
typeFilter.addEventListener("change", filterCars);
priceFilter.addEventListener("change", filterCars);


/* =========================
   FAVORITE BUTTON
========================= */

const heartButtons =
    document.querySelectorAll(".heart-btn");


heartButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            button.innerHTML = "♥";

        } else {

            button.innerHTML = "♡";

        }

    });

});


/* =========================
   CAR DETAILS MODAL
========================= */

const modal =
    document.getElementById("carModal");

const modalClose =
    document.getElementById("modalClose");

const modalTitle =
    document.getElementById("modalTitle");

const modalEnquiry =
    document.getElementById("modalEnquiry");


const carDescriptions = {

    "BMW 5 Series":
        "A sophisticated luxury sedan combining elegant design, powerful performance and intelligent technology.",

    "Mercedes-Benz GLE":
        "A premium SUV offering outstanding comfort, advanced technology and confident performance.",

    "Audi A6":
        "A refined executive sedan featuring premium interiors, modern technology and dynamic performance.",

    "Porsche 911 Carrera":
        "An iconic sports car delivering exhilarating performance, precision handling and timeless design.",

    "Toyota Land Cruiser":
        "A legendary SUV built for adventure while maintaining exceptional comfort and everyday practicality.",

    "BMW iX":
        "A next-generation electric SUV combining sustainable mobility, luxury and impressive electric performance."

};


document.querySelectorAll(".details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const carName =
            button.dataset.car;

        modalTitle.textContent =
            carName;

        document.getElementById("modalDescription").textContent =
            carDescriptions[carName] ||
            "Experience exceptional design, performance and comfort.";

        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


function closeModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


modalClose.addEventListener("click", closeModal);


/* Close modal when clicking outside */

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});


/* Close modal with Escape */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* =========================
   MODAL → CONTACT
========================= */

modalEnquiry.addEventListener("click", () => {

    closeModal();

});


/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const interest =
        document.getElementById("interest").value;


    if (!name || !phone || !email || !interest) {

        formMessage.textContent =
            "Please fill in all required fields.";

        return;

    }


    formMessage.textContent =
        `Thanks ${name}! Our team will contact you shortly.`;


    contactForm.reset();

});


/* =========================
   SIMPLE SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(
        ".car-card, .service-card, .feature, .about-image, .contact-form"
    );


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});