document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       PRELOADER
    ========================================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (preloader) {
                preloader.classList.add("hide");
            }

        }, 1200);

    });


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

        if (!typing) return;

        const currentWord = words[wordIndex];

        if (!deleting) {

            typing.textContent =
                currentWord.substring(0, letterIndex);

            letterIndex++;

            if (letterIndex > currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typing.textContent =
                currentWord.substring(0, letterIndex);

            letterIndex--;

            if (letterIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }

                letterIndex = 0;
            }
        }

        setTimeout(
            typeEffect,
            deleting ? 60 : 120
        );
    }

    typeEffect();


    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const sections = document.querySelectorAll("main section");

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sections.forEach((section) => {

        section.classList.add("hidden");

        revealObserver.observe(section);

    });


    /* ==========================================
       MOBILE HAMBURGER MENU
    ========================================== */

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-links");

    function closeMenu() {

        if (!hamburger || !navMenu) return;

        hamburger.classList.remove("active");
        navMenu.classList.remove("active");

        hamburger.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen =
                navMenu.classList.toggle("active");

            hamburger.classList.toggle(
                "active",
                isOpen
            );

            hamburger.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });


        /* Close menu when clicking a link */

        navMenu.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                closeMenu();

            });

        });


        /* Close menu when clicking outside */

        document.addEventListener("click", (event) => {

            if (
                navMenu.classList.contains("active") &&
                !navMenu.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {

                closeMenu();

            }

        });

    }


    /* ==========================================
       ACTIVE NAVIGATION
    ========================================== */

    const navLinks =
        document.querySelectorAll(".nav-links a");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop - 180;

            if (window.scrollY >= sectionTop) {

                currentSection =
                    section.getAttribute("id");

            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();


    /* ==========================================
       SCROLL TO TOP BUTTON
    ========================================== */

    const topBtn =
        document.createElement("button");

    topBtn.id = "topBtn";
    topBtn.innerHTML = "↑";
    topBtn.setAttribute(
        "aria-label",
        "Scroll to top"
    );

    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    function updateTopButton() {

        if (window.scrollY > 400) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    }

    window.addEventListener(
        "scroll",
        updateTopButton
    );

    updateTopButton();


    /* ==========================================
       CURSOR GLOW
    ========================================== */

    const glow =
        document.createElement("div");

    glow.id = "cursorGlow";

    document.body.appendChild(glow);

    document.addEventListener(
        "mousemove",
        (event) => {

            glow.style.left =
                `${event.clientX}px`;

            glow.style.top =
                `${event.clientY}px`;

        }
    );


    /* ==========================================
       COUNTER ANIMATION
    ========================================== */

    const counters =
        document.querySelectorAll(".counter");

    const counterObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    const counter =
                        entry.target;

                    const target =
                        Number(counter.dataset.target);

                    let count = 0;

                    const duration = 1200;

                    const startTime =
                        performance.now();

                    function updateCounter(currentTime) {

                        const progress =
                            Math.min(
                                (currentTime - startTime) /
                                duration,
                                1
                            );

                        count =
                            Math.floor(
                                progress * target
                            );

                        counter.textContent =
                            count;

                        if (progress < 1) {

                            requestAnimationFrame(
                                updateCounter
                            );

                        } else {

                            counter.textContent =
                                target + "+";

                        }

                    }

                    requestAnimationFrame(
                        updateCounter
                    );

                    counterObserver.unobserve(counter);

                });

            },
            {
                threshold: 0.5
            }
        );

    counters.forEach((counter) => {

        counterObserver.observe(counter);

    });


    /* ==========================================
       PROJECT IMAGE SLIDER
    ========================================== */

    const slides =
        Array.from(
            document.querySelectorAll(".slide")
        );

    const nextBtn =
        document.querySelector(".next");

    const prevBtn =
        document.querySelector(".prev");

    let currentSlide = 0;

    function showSlide(index) {

        if (!slides.length) return;

        currentSlide =
            (index + slides.length) %
            slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle(
                "active",
                i === currentSlide
            );

        });

    }

    if (slides.length) {

        showSlide(0);

    }

    if (nextBtn) {

        nextBtn.addEventListener(
            "click",
            () => {

                showSlide(
                    currentSlide + 1
                );

            }
        );

    }

    if (prevBtn) {

        prevBtn.addEventListener(
            "click",
            () => {

                showSlide(
                    currentSlide - 1
                );

            }
        );

    }


    /* ==========================================
       LIGHTBOX
    ========================================== */

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImg =
        document.getElementById("lightbox-img");

    const lightboxCaption =
        document.getElementById(
            "lightbox-caption"
        );

    const closeLightbox =
        document.querySelector(
            ".close-lightbox"
        );

    const lightboxPrev =
        document.querySelector(
            ".lightbox-prev"
        );

    const lightboxNext =
        document.querySelector(
            ".lightbox-next"
        );


    /* ------------------------------------------
       PROJECT LIGHTBOX
    ------------------------------------------ */

    function openProjectLightbox(index) {

        if (
            !lightbox ||
            !lightboxImg ||
            !slides.length
        ) return;

        currentSlide =
            (index + slides.length) %
            slides.length;

        lightboxImg.src =
            slides[currentSlide].src;

        lightboxImg.alt =
            slides[currentSlide].alt;

        if (lightboxCaption) {

            lightboxCaption.textContent =
                slides[currentSlide].alt;

        }

        lightbox.classList.add("show");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow =
            "hidden";

    }


    function closeLightboxFunction() {

        if (!lightbox) return;

        lightbox.classList.remove("show");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

    }


    function updateProjectLightbox() {

        if (!slides.length) return;

        lightboxImg.src =
            slides[currentSlide].src;

        lightboxImg.alt =
            slides[currentSlide].alt;

        if (lightboxCaption) {

            lightboxCaption.textContent =
                slides[currentSlide].alt;

        }

    }


    slides.forEach((slide, index) => {

        slide.style.cursor = "zoom-in";

        slide.addEventListener(
            "click",
            () => {

                openProjectLightbox(index);

            }
        );

    });


    /* ------------------------------------------
       CERTIFICATE LIGHTBOX
    ------------------------------------------ */

    const certificateImages =
        document.querySelectorAll(
            ".certificate-card img"
        );

    certificateImages.forEach((image) => {

        image.style.cursor = "zoom-in";

        image.addEventListener(
            "click",
            () => {

                if (!lightbox || !lightboxImg)
                    return;

                lightboxImg.src =
                    image.src;

                lightboxImg.alt =
                    image.alt;

                if (lightboxCaption) {

                    lightboxCaption.textContent =
                        image.alt;

                }

                lightbox.classList.add(
                    "show"
                );

                lightbox.setAttribute(
                    "aria-hidden",
                    "false"
                );

                document.body.style.overflow =
                    "hidden";

            }
        );

    });


    /* ------------------------------------------
       LIGHTBOX BUTTONS
    ------------------------------------------ */

    closeLightbox?.addEventListener(
        "click",
        closeLightboxFunction
    );


    if (lightbox) {

        lightbox.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === lightbox
                ) {

                    closeLightboxFunction();

                }

            }
        );

    }


    lightboxNext?.addEventListener(
        "click",
        () => {

            currentSlide++;

            if (
                currentSlide >=
                slides.length
            ) {

                currentSlide = 0;

            }

            updateProjectLightbox();

        }
    );


    lightboxPrev?.addEventListener(
        "click",
        () => {

            currentSlide--;

            if (currentSlide < 0) {

                currentSlide =
                    slides.length - 1;

            }

            updateProjectLightbox();

        }
    );


    /* ==========================================
       KEYBOARD CONTROLS
    ========================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                !lightbox ||
                !lightbox.classList.contains("show")
            ) return;


            if (event.key === "Escape") {

                closeLightboxFunction();

            }


            if (event.key === "ArrowRight") {

                lightboxNext?.click();

            }


            if (event.key === "ArrowLeft") {

                lightboxPrev?.click();

            }

        }
    );

});