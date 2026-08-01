const starField = document.getElementById("starField");

for(let i = 0; i < 400; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    // Random Size
    const size = Math.random() * 2 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    // Random Position
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    // Different Brightness
    const opacity = Math.random() * 0.7 + 0.2;

    star.style.opacity = opacity;

    // Different Glow
    star.style.boxShadow =
        `0 0 ${size * 5}px rgba(255,255,255,${opacity})`;

    // Different Speed
    star.style.animationDuration =
        (2 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    starField.appendChild(star);

}
/* ======================================
   WISH STARS
====================================== */

const wishContainer = document.getElementById("wishStars");
const wishMessage = document.getElementById("wishMessage");

const wishes = [

    "❤️ You are the best thing that has ever happened to me.",

    "✨ Every smile of yours makes my world brighter.",

    "🌙 Every moment with you becomes a beautiful memory.",

    "💖 Thank you for loving me just the way I am.",

    "🌸 You make ordinary days feel extraordinary.",

    "💞 My favorite place will always be beside you.",

    "🌠 I will keep choosing you, every single day.",

    "❤️ One last wish is waiting in the sky..."

];

const positions = [

    {top:18,left:20},
    {top:30,left:72},
    {top:44,left:48},
    {top:58,left:16},
    {top:72,left:82},
    {top:80,left:38},
    {top:24,left:88},
    {top:58,left:90}

];

let foundStars = 0;

positions.forEach((pos,index)=>{

    const star = document.createElement("div");

    star.className = "wish-star";

    star.style.left = pos.left + "%";
    star.style.top = pos.top + "%";

    star.innerHTML =
    `<img src="images/sparkle.png">`;

    star.addEventListener("click",()=>{

        if(star.classList.contains("found"))
            return;

        star.classList.add("found");

        foundStars++;

        showWish(wishes[index]);

        createSparkles(star);

        if(foundStars===8){

            allStarsFound();

        }

    });

    wishContainer.appendChild(star);

});
/* ======================================
   SHOW MESSAGE
====================================== */

function showWish(text){

    wishMessage.innerHTML=text;

    wishMessage.style.opacity="1";

    clearTimeout(window.hideWish);

    window.hideWish=setTimeout(()=>{

        wishMessage.style.opacity="0";

    },3500);

}
/* ======================================
   SPARKLE BURST
====================================== */

function createSparkles(star){

    const rect = star.getBoundingClientRect();

    for(let i=0;i<12;i++){

        const s=document.createElement("div");

        s.className="miniSparkle";

        s.style.left=rect.left+15+"px";
        s.style.top=rect.top+15+"px";

        const angle=Math.random()*360;
        const distance=25+Math.random()*25;

        s.style.setProperty("--x",
            Math.cos(angle*Math.PI/180)*distance+"px");

        s.style.setProperty("--y",
            Math.sin(angle*Math.PI/180)*distance+"px");

        document.body.appendChild(s);

        setTimeout(()=>{

            s.remove();

        },900);

    }

}
/* ===================================
   ALL STARS FOUND
=================================== */

function allStarsFound(){

    setTimeout(startFinalSequence,10000);

}
function startFinalSequence(){

    const container =
        document.getElementById("shootingContainer");

    const star =
        document.createElement("div");

    star.className="big-shooting";

    star.style.left="-250px";

    star.style.top="120px";

    container.appendChild(star);

    setTimeout(()=>{

        star.remove();

        // Next phase here

    },2800);

}
setTimeout(() => {

    document.getElementById("continueBtn").classList.add("show");

}, 3000);