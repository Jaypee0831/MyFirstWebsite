/* ==========================================
   TYPING ANIMATION
========================================== */

const words = [
    "Web Designer",
    "Front-End Developer",
    "PHP Developer",
    "UI Designer",
    "IT Student"
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();

/* ==========================================
   SCROLL REVEAL
========================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/* ==========================================
   SCROLL TO TOP BUTTON
========================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.id = "topBtn";

topBtn.onclick = ()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

/* ==========================================
   CURSOR GLOW
========================================== */

const glow = document.createElement("div");

glow.id = "cursorGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});

/*==========================================
    HAMBURGER MENU
==========================================*/

const hamburger = document.querySelector(".hamburger");

const navMenu = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");

    navMenu.classList.toggle("active");

});

/* Close menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        hamburger.classList.remove("active");

        navMenu.classList.remove("active");

    });

});

/*==========================================
        COUNTER ANIMATION
==========================================*/

const counters = document.querySelectorAll(".counter");

const speed = 60;

const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const updateCounter = ()=>{

                const increment = Math.ceil(target / speed);

                count += increment;

                if(count < target){

                    counter.innerText = count;

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

},{
    threshold:.6
});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/* ==========================
   PROJECT SLIDER
========================== */

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

if (nextBtn && prevBtn) {

    nextBtn.addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    prevBtn.addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

}

/*==========================
      IMAGE LIGHTBOX
==========================*/

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeLightbox = document.querySelector(".close-lightbox");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

const projectImages = document.querySelectorAll(".slide");

let currentImage = 0;

function openLightbox(index){

    currentImage = index;

    lightbox.style.display = "flex";

    updateLightbox();

}

function updateLightbox(){

    lightboxImg.src = projectImages[currentImage].src;

    lightboxCaption.textContent = projectImages[currentImage].alt;

}

projectImages.forEach((img,index)=>{

    img.style.cursor = "zoom-in";

    img.addEventListener("click",()=>{

        openLightbox(index);

    });

});

lightboxNext.addEventListener("click",()=>{

    currentImage++;

    if(currentImage >= projectImages.length){

        currentImage = 0;

    }

    updateLightbox();

});

lightboxPrev.addEventListener("click",()=>{

    currentImage--;

    if(currentImage < 0){

        currentImage = projectImages.length - 1;

    }

    updateLightbox();

});

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display = "none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

/*==========================
    CONTACT FORM
==========================*/

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if(name==="" || email==="" || subject==="" || message===""){

        alert("Please complete all fields.");

        return;

    }

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});

/*==========================
      CERTIFICATE LIGHTBOX
==========================*/

const certificateImages = document.querySelectorAll(".certificate-card img");

certificateImages.forEach((img)=>{

    img.addEventListener("click",()=>{

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

        lightboxCaption.textContent = img.alt;

    });

});

/*==========================
        PRELOADER
==========================*/

window.addEventListener("load",()=>{

    const preloader = document.getElementById("preloader");

    setTimeout(()=>{

        preloader.classList.add("hide");

    },1200);

});