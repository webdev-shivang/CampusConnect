const toggle = document.querySelector(".nav-toggle");

const nav = document.querySelector(".nav-list");

toggle.addEventListener("click", () => {

    const expanded =
        toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute(
        "aria-expanded",
        !expanded
    );

    toggle.classList.toggle("active");

    nav.classList.toggle("active");

});
const links = document.querySelectorAll(".nav-list a");

links.forEach(link => {

    link.addEventListener("click", () => {

        toggle.classList.remove("active");

        nav.classList.remove("active");

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});
document.addEventListener("click", event => {

    const clickedInside =
        event.target.closest(".site-nav");

    if(!clickedInside){

        nav.classList.remove("active");

        toggle.classList.remove("active");

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});