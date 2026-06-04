/* =========================
   MOBILE MENU
========================= */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if(menuIcon){

    menuIcon.onclick = () => {

        menuIcon.classList.toggle("fa-xmark");
        navbar.classList.toggle("active");

    };

}

/* =========================
   CLOSE MENU ON NAV CLICK
========================= */

document.querySelectorAll(".navbar a")
.forEach(link => {

    link.addEventListener("click", () => {

        if(menuIcon){

            menuIcon.classList.remove("fa-xmark");
            navbar.classList.remove("active");

        }

    });

});

/* =========================
   TYPING ANIMATION
========================= */

const roles = [

    "Software Engineer",
    "Frontend Developer",
    "React Native Developer"

];

let roleIndex = 0;
let charIndex = 0;

const typingElement =
document.getElementById("typing");

function typeText(){

    if(!typingElement) return;

    if(charIndex < roles[roleIndex].length){

        typingElement.textContent +=
        roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText,100);

    }else{

        setTimeout(deleteText,1500);

    }

}

function deleteText(){

    if(charIndex > 0){

        typingElement.textContent =
        roles[roleIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(deleteText,50);

    }else{

        roleIndex++;

        if(roleIndex >= roles.length){

            roleIndex = 0;

        }

        setTimeout(typeText,300);

    }

}

typeText();

/* =========================
   ACTIVE NAVBAR
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.offsetHeight;

        if(
            pageYOffset >= sectionTop
            &&
            pageYOffset <
            sectionTop + sectionHeight
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            ===
            "#" + current
        ){

            link.classList.add("active");

        }

    });

});

/* =========================
   HEADER BACKGROUND
========================= */

const header =
document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(!header) return;

    if(window.scrollY > 50){

        header.style.background =
        "rgba(8,27,41,.95)";

    }else{

        header.style.background =
        "rgba(8,27,41,.75)";

    }

});

/* =========================
   SCROLL REVEAL
========================= */

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:0.15
}

);

document
.querySelectorAll(
'.about,.skills,.projects,.experience,.contact'
)
.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if(!topBtn) return;

    if(window.scrollY > 400){

        topBtn.style.opacity = "1";
        topBtn.style.visibility = "visible";

    }else{

        topBtn.style.opacity = "0";
        topBtn.style.visibility = "hidden";

    }

});

/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
            document.querySelector(
                this.getAttribute("href")
            );

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        }

    );

});