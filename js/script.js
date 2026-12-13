
function updateGreeting() {

    
    let currentHour = new Date().getHours();

    
    let greeting = document.getElementById("greeting");


    if (currentHour < 12) {
        greeting.textContent = "GOOD MORNING! WELCOME TO MY PORTFOLIO";
    }
    else if (currentHour < 18) {
        greeting.textContent = "GOOD AFTERNOON! WELCOME TO MY PORTFOLIO";
    }
    else {
        greeting.textContent = "GOOD EVENING! WELCOME TO MY PORTFOLIO";
    }
}


updateGreeting();




let backToTopButton = document.getElementById("backToTop");


window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTopButton.style.display = "block";

    } else {

        backToTopButton.style.display = "none";

    }

});


backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.navbar .nav-link[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, {
    rootMargin: "-25% 0px -60% 0px"
});

sections.forEach((section) => {
    observer.observe(section);
});