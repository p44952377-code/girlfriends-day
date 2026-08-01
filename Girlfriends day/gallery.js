// ======================================
// OUR BEAUTIFUL MEMORIES
// ======================================

const camera = document.getElementById("camera");
const flash = document.getElementById("flash");
const memoryWall = document.getElementById("memoryWall");
const finalMessage = document.getElementById("finalMessage");
const nextBtn = document.getElementById("nextBtn");
const bgMusic = document.getElementById("bgMusic");

// Printing order
const memories = [

    {
        image: "images/photo7.jpg",
        text: "Our First Pic ❤️"
    },

    {
        image: "images/photo2.jpg",
        text: "My Happy Day ❤️"
    },

    {
        image: "images/photo3.jpg",
        text: "Together Forever ❤️"
    },

    {
        image: "images/photo4.jpg",
        text: "Mine Forever ❤️"
    },

    {
        image: "images/photo5.jpg",
        text: "Movie Date ❤️"
    },

    {
        image: "images/photo6.jpg",
        text: "You and Me ❤️"
    },

    {
        image: "images/photo1.jpg",
        text: "Many More to Come ❤️"
    }

];

// Scrapbook positions
const positions = [

    { top: 20, left: 8, rotate: -15 },

    { top: 40, left: 60, rotate: 12 },

    { top: 180, left: 28, rotate: -8 },

    { top: 210, left: 72, rotate: 10 },

    { top: 340, left: 10, rotate: -12 },

    { top: 360, left: 52, rotate: 15 },

    { top: 410, left: 32, rotate: -8 }

];

let current = 0;
let busy = false;

// --------------------
// MUSIC
// --------------------

camera.addEventListener("click", () => {

    if (bgMusic.paused) {

        bgMusic.volume = 0.4;

        bgMusic.play().catch(() => {});

    }

}, { once: true });


// --------------------
// CAMERA CLICK
// --------------------

camera.addEventListener("click", () => {

    if (busy) return;

    if (current >= memories.length) return;

    busy = true;

    shakeCamera();

    setTimeout(() => {

        flash.classList.add("flash");

    }, 180);

    setTimeout(() => {

        flash.classList.remove("flash");

        printPhoto();

    }, 500);

});


// --------------------
// SHAKE
// --------------------

function shakeCamera() {

    camera.animate(

        [

            { transform: "translateX(0px)" },

            { transform: "translateX(-8px)" },

            { transform: "translateX(8px)" },

            { transform: "translateX(-8px)" },

            { transform: "translateX(8px)" },

            { transform: "translateX(0px)" }

        ],

        {

            duration: 350

        }

    );

}


// --------------------
// PRINT PHOTO
// --------------------

function printPhoto() {

    const card = document.createElement("div");

    card.className = "polaroid";

    const img = document.createElement("img");

img.src = memories[current].image;

card.appendChild(img);

const caption = document.createElement("p");

caption.className = "memoryText";

caption.textContent = memories[current].text;

card.appendChild(caption);

    memoryWall.appendChild(card);

    const place = positions[current];

    card.style.left = place.left + "%";

    card.style.top = place.top + "px";

    card.style.transform = `rotate(${place.rotate}deg)`;

    createHearts();

    current++;

    busy = false;

    if (current === memories.length) {

        setTimeout(() => {

            finalMessage.classList.add("show");

            nextBtn.classList.add("show");

        }, 1200);

    }

}


// --------------------
// HEARTS
// --------------------

function createHearts() {

    for (let i = 0; i < 10; i++) {

        const heart = document.createElement("div");

        heart.className = "heartBurst";

        heart.innerHTML = "❤";

        heart.style.left =
            (48 + Math.random() * 5) + "%";

        heart.style.top = "120px";

        heart.style.fontSize =
            (18 + Math.random() * 18) + "px";

        heart.style.transform =
            `translate(${(Math.random() - 0.5) * 120}px,0px)`;

        memoryWall.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 2000);

    }

}


// --------------------
// NEXT PAGE
// --------------------

nextBtn.addEventListener("click", () => {

    window.location.href = "stars.html";

});
