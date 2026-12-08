
/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        if (navbar.classList.contains("active")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }

    });

}

// Close menu after clicking a navigation link

document.querySelectorAll(".navbar a").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        if (menuBtn) {
            menuBtn.innerHTML = "☰";
        }

    });

});


/* =========================================
   2. FAVORITE SONG PLAY / PAUSE
========================================= */

const loveSong = document.getElementById("loveSong");
const playBtn = document.getElementById("playBtn");

if (loveSong && playBtn) {

    playBtn.addEventListener("click", function () {

        if (loveSong.paused) {

            loveSong.play()
                .then(function () {
                    playBtn.innerHTML = "⏸ Pause Our Song";
                })
                .catch(function () {
                    alert("Please check your song file in the assets folder.");
                });

        } else {

            loveSong.pause();
            playBtn.innerHTML = "▶ Play Our Song";

        }

    });

    // Reset button when the song finishes

    loveSong.addEventListener("ended", function () {

        playBtn.innerHTML = "▶ Play Our Song";

    });

}


/* =========================================
   3. PHOTO GALLERY CLICK EFFECT
========================================= */

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(function (img) {

    img.style.cursor = "pointer";

    img.addEventListener("click", function () {

        const imageWindow = window.open("");

        if (imageWindow) {

            imageWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Our Beautiful Memory ❤️</title>
                    <style>
                        body {
                            margin: 0;
                            background: #2b1721;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            min-height: 100vh;
                        }

                        img {
                            max-width: 95%;
                            max-height: 95vh;
                            object-fit: contain;
                            border-radius: 12px;
                            box-shadow: 0 0 30px rgba(255, 143, 171, 0.3);
                        }
                    </style>
                </head>
                <body>
                    <img src="${img.src}" alt="Our Memory">
                </body>
                </html>
            `);

            imageWindow.document.close();

        }

    });

});


/* =========================================
   4. SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   5. FLOATING HEART ANIMATION
========================================= */

function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

    heart.style.color = "#e75480";
    heart.style.fontSize = (Math.random() * 20 + 12) + "px";

    heart.style.opacity = "0.6";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    heart.style.transition = "transform 6s linear, opacity 6s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(function () {

        heart.style.transform =
            "translateY(-110vh) rotate(360deg)";

        heart.style.opacity = "0";

    });

    setTimeout(function () {

        heart.remove();

    }, 6000);

}

// Create a floating heart every 900 milliseconds

setInterval(createFloatingHeart, 900);


/* =========================================
   6. WELCOME MESSAGE
========================================= */

console.log("Welcome to Our Love Story ❤️");

console.log("Every memory with you is special!");

