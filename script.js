// EXISTING MENU TOGGLE
// (Keep this if it controls a DIFFERENT menu element)

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");

        const isOpen = menuToggle.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
}


// SCROLL NAVIGATION

const sections = document.querySelectorAll("#home, #about, #contact");
const navLinks = document.querySelectorAll("nav ul li a, .mobile-overlay ul li a");

function updateActiveLink() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - window.innerHeight * 0.35) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);


// IMAGE PROTECTION

document.querySelectorAll("img").forEach((img) => {

    img.addEventListener("contextmenu", (e) => {
        e.preventDefault();
    });

    img.addEventListener("dragstart", (e) => {
        e.preventDefault();
    });

    img.addEventListener("touchstart", (e) => {
        // Allow normal touch interaction
    }, { passive: true });

});


// // BURGER MENU ANIMATION

// const menuTogglebg = document.getElementById("menuTogglebg");

// let isAnimating = false;

// if (menuTogglebg) {

//     menuTogglebg.addEventListener("click", () => {

//         if (isAnimating) return;

//         isAnimating = true;

//         const isOpening = !menuTogglebg.classList.contains("active");

//         if (isOpening) {

//             menuTogglebg.classList.add("active");

//             menuTogglebg.setAttribute("aria-expanded", "true");
//             menuTogglebg.setAttribute("aria-label", "Close menu");

//         } else {

//             menuTogglebg.classList.remove("active");
//             menuTogglebg.classList.add("closing");

//             menuTogglebg.setAttribute("aria-expanded", "false");
//             menuTogglebg.setAttribute("aria-label", "Open menu");

//         }

//         setTimeout(() => {

//             if (!isOpening) {
//                 menuTogglebg.classList.remove("closing");
//             }

//             isAnimating = false;

//         }, 160);

//     });

// }


// BURGER MENU + FULLSCREEN OVERLAY

const menuTogglebg = document.getElementById("menuTogglebg");
const mobileOverlay = document.getElementById("mobileOverlay");

let isAnimating = false;

function closeMobileMenu() {

    if (!menuTogglebg.classList.contains("active")) return;

    menuTogglebg.classList.remove("active");
    menuTogglebg.classList.add("closing");

    mobileOverlay.classList.remove("active");

    menuTogglebg.setAttribute("aria-expanded", "false");
    menuTogglebg.setAttribute("aria-label", "Open menu");

    isAnimating = true;

    setTimeout(() => {
        menuTogglebg.classList.remove("closing");
        isAnimating = false;
    }, 160);
}


// BURGER CLICK

menuTogglebg.addEventListener("click", () => {

    if (isAnimating) return;

    isAnimating = true;

    const isOpening = !menuTogglebg.classList.contains("active");

    if (isOpening) {

        menuTogglebg.classList.add("active");
        mobileOverlay.classList.add("active");

        menuTogglebg.setAttribute("aria-expanded", "true");
        menuTogglebg.setAttribute("aria-label", "Close menu");

    } else {

        closeMobileMenu();
        return;

    }

    setTimeout(() => {
        isAnimating = false;
    }, 160);

});


// CLOSE OVERLAY WHEN A NAVIGATION LINK IS CLICKED

const mobileLinks = mobileOverlay.querySelectorAll("ul a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMobileMenu();
    });

});



// RESUME BUTTON

const resumeBtn = document.getElementById("resumeBtn");
const toast = document.getElementById("toast");
let toastTimeout;

// 1. TOAST (Click)
resumeBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Stops the link from jumping to #about

    // Show the toast
    toast.classList.add("show");

    // Reset timer if clicked multiple times quickly
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000); // Hides after 3 seconds
});


// 2. MAGNET HOVER & PRESS SCALE-DOWN (GSAP)
let boundingRect = resumeBtn.getBoundingClientRect();

const updateRect = () => {
    boundingRect = resumeBtn.getBoundingClientRect();
};

window.addEventListener('resize', updateRect);
resumeBtn.addEventListener('pointerenter', updateRect);

resumeBtn.addEventListener('mousemove', (e) => {
    const mouseposX = e.clientX - boundingRect.left;
    const mouseposY = e.clientY - boundingRect.top;

    gsap.to(resumeBtn, {
        x: (mouseposX - boundingRect.width / 2) * 0.6,
        y: (mouseposY - boundingRect.height / 2) * 0.8,
        duration: 0.4, //how easy the btn gets pulled
        ease: 'power3.out',
    });
});

// when user clicks down
resumeBtn.addEventListener("pointerdown", () => {
    gsap.to(resumeBtn, {
        scale: 0.90,
        duration: 0.15,
        ease: "power2.out",
    });
});

const releasePress = () => {
    gsap.to(resumeBtn, {
        scale: 1,
        duration: 0.45,
        ease: "elastic.out(1, 0.4)",
    });
};

// when user click lifts
resumeBtn.addEventListener("pointerup", releasePress);

// when mouse leaves button
resumeBtn.addEventListener("pointerleave", () => {
    gsap.to(resumeBtn, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)",
    });
});



// // CLEAR FORM
// const postcardForm = document.querySelector('.postcard-form');

// postcardForm.addEventListener('submit', async (e) => {
//     e.preventDefault(); // Blocks the redirect to Web3Forms' branded page

//     const response = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         body: new FormData(postcardForm)
//     });

//     if (response.ok) {
//         postcardForm.reset(); // Clears the inputs while keeping the user on your site
//     }
// });



(() => {
    const postcardForm = document.querySelector('.postcard-form');
    const toastOverlay = document.getElementById('postcardToast');
    const toastCloseBtn = toastOverlay.querySelector('.toast-close');
    const toastProgress = toastOverlay.querySelector('.toast-progress');

    let postcardToastTimer;

    function showPostcardToast() {
        clearTimeout(postcardToastTimer);

        // Restart the 5s progress bar animation cleanly if triggered more than once
        toastProgress.style.animation = 'none';
        toastProgress.offsetHeight; // Forces browser reflow
        toastProgress.style.animation = '';

        toastOverlay.classList.add('show');
        toastOverlay.setAttribute('aria-hidden', 'false');

        postcardToastTimer = setTimeout(hidePostcardToast, 5000);
    }

    function hidePostcardToast() {
        clearTimeout(postcardToastTimer);
        toastOverlay.classList.remove('show');
        toastOverlay.setAttribute('aria-hidden', 'true');
    }

    toastCloseBtn.addEventListener('click', hidePostcardToast);

    toastOverlay.addEventListener('click', (e) => {
        if (e.target === toastOverlay) hidePostcardToast();
    });

    postcardForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(postcardForm);
        const json = JSON.stringify(Object.fromEntries(formData));

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        });

        const result = await response.json();
        if (result.success) {
            postcardForm.reset();
            showPostcardToast();
        }
    });
})();





(() => {
    function runHeroHeadingAnimation() {
        const heading = document.querySelector(".hero-heading");
        if (!heading) return;

        const words = Array.from(heading.querySelectorAll(".word"));
        if (!words.length) return;

        heading.classList.remove("hero-anim-play");
        words.forEach((word) => word.style.removeProperty("--line-delay"));

        const lineTops = [];
        const tolerance = 12;

        words.forEach((word) => {
            const top = Math.round(word.getBoundingClientRect().top);
            let lineIndex = lineTops.findIndex((lineTop) => Math.abs(lineTop - top) <= tolerance);

            if (lineIndex === -1) {
                lineIndex = lineTops.length;
                lineTops.push(top);
            }

            // Line 1: 0s delay + 1.65s duration = 1.65s
            // Line 2: 0.22s delay + 1.65s duration = 2.20s total
            const delaySeconds = lineIndex === 0 ? 0 : 0.22;
            word.style.setProperty("--line-delay", `${delaySeconds}s`);
        });

        void heading.offsetWidth;
        heading.classList.add("hero-anim-play");
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            requestAnimationFrame(() => requestAnimationFrame(runHeroHeadingAnimation));
        });
    } else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            requestAnimationFrame(runHeroHeadingAnimation);
        }, { once: true });
    } else {
        requestAnimationFrame(runHeroHeadingAnimation);
    }
})();




// btn magnet

// const resumeBtn = document.querySelector('#resumeBtn');
// let boundingRect = resumeBtn.getBoundingClientRect();

// window.addEventListener('resize', ()=> {
//     boundingRect = resumeBtn.getBoundingClientRect();
// });

// resumeBtn.addEventListener('mousemove', (e) => {
//     const mouseposX = e.pageX - boundingRect.left;
//     const mouseposY = e.pageY - boundingRect.top;

//     gsap.to(resumeBtn, {
//         x: (mouseposX - boundingRect.width / 2) * 0.4,
//         y: (mouseposY - boundingRect.height / 2) * 0.4,
//         duration: 0.8,
//         ease: 'power3.out',
//     });
// });

// resumeBtn.addEventListener('mouseleave', () => {
//     gsap.to(resumeBtn, {
//         x: 0,
//         y: 0,
//         duration: 0.8,
//         ease: 'elastic.out(1,0.3)'
//     });
// });



