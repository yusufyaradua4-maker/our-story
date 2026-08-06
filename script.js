console.log("NEW SCRIPT LOADED");
// ================================
// OUR STORY ❤️
// Created for TY & Aya TY
// ================================

// Loading Screen
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.style.display = "none";
    }, 2500);

    setTimeout(typeLetter, 3000);
});

// ================================
// Relationship Timer
// ================================

const startDate = new Date("December 6, 2025 00:00:00");

const timer = document.getElementById("timeTogether");

function updateTimer() {

    if (!timer) return;

    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timer.innerHTML =
        `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes ❤️ ${seconds} Seconds`;

}

updateTimer();
setInterval(updateTimer, 1000);

// ================================
// Music
// ================================

document.getElementById("startBtn").addEventListener("click", () => {

    // Hide the welcome screen
    document.getElementById("envelopeScreen").style.display = "none";

    // Play the music
    music.play();

    // Scroll to the story
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });

});

// ================================
// Final Surprise
// ================================

const surpriseBtn = document.getElementById("surpriseBtn");

if (surpriseBtn) {

    surpriseBtn.addEventListener("click", () => {

       document.body.classList.add("celebrate");

setTimeout(() => {

    alert("❤️ Every love story is beautiful...\n\nBut ours is my favorite.\n\nForever Yours,\nTY ❤️");

    document.body.classList.remove("celebrate");

}, 500);

    });

}

// ================================
// Floating Hearts
// ================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 700);

// ================================
// Lightbox
// ================================

const images = document.querySelectorAll(".photos img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeLightbox");

if (lightbox && lightboxImage && closeBtn) {

    images.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.style.display = "flex";

            lightboxImage.src = image.src;

        });

    });

    closeBtn.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.style.display = "none";

        }

    });

}

// ================================
// Typing Love Letter
// ================================

const letter = `

My Dearest Aya TY,

If someone had asked me what happiness looked like,
I wouldn't have known the answer.

Then Allah brought you into my life.

Since December 6, 2025,
you have become one of the greatest blessings in my life.

Your smile brightens my darkest days.
Your kindness inspires me.
Your love gives me strength.

Thank you for believing in me,
supporting me,
and making every moment we spend together unforgettable.

I pray that Allah continues to guide us,
protect our love,
fill our hearts with patience,
mercy and understanding,
and grant us a beautiful future together.

No matter where life takes us,
I promise to always appreciate you.

Forever Yours,

❤️ TY

`;

const letterBox = document.getElementById("loveLetter");

let index = 0;

function typeLetter() {

    if (!letterBox) return;

    if (index < letter.length) {

        letterBox.innerHTML += letter.charAt(index);

        index++;

        setTimeout(typeLetter, 40);

    }

    // ==========================
// Falling Rose Petals
// ==========================

function createRosePetal() {

    const petal = document.createElement("div");

    petal.className = "rose-petal";

    petal.innerHTML = "🌹";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize = (20 + Math.random() * 20) + "px";

    petal.style.animationDuration = (8 + Math.random() * 5) + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 13000);

}

setInterval(createRosePetal, 1800);

}