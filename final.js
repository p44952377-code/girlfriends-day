const background = document.getElementById("background");

const canvas = document.createElement("canvas");
background.appendChild(canvas);

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});


// Firework particles

let particles = [];


// Create heart points

function createHeartPoints(){

    let points = [];

    for(let t = 0; t < Math.PI * 2; t += 0.15){

        let x = 16 * Math.pow(Math.sin(t),3);

        let y =
        -(13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t));


        points.push({
            x:x,
            y:y
        });

    }

    return points;

}


// Launch firework

function launchFirework(){

    let startX = Math.random()*canvas.width;

    let startY = canvas.height;


let targetX = Math.random() * canvas.width;

let targetY = Math.random() * (canvas.height * 0.6);


    let rocket = {

        x:startX,
        y:startY,

        targetX,
        targetY,

        speed:8

    };


    function moveRocket(){

        let dx = targetX - rocket.x;
        let dy = targetY - rocket.y;

        let distance = Math.sqrt(dx*dx + dy*dy);


        if(distance < 10){

            explodeHeart(targetX,targetY);

            return;

        }


        rocket.x += dx/distance * rocket.speed;
        rocket.y += dy/distance * rocket.speed;


        ctx.beginPath();

        ctx.arc(
            rocket.x,
            rocket.y,
            3,
            0,
            Math.PI*2
        );

        ctx.fillStyle="white";

        ctx.fill();


        requestAnimationFrame(moveRocket);

    }


    moveRocket();

}



// Explosion

function explodeHeart(x,y){

    let points=createHeartPoints();


    points.forEach(point=>{


        particles.push({

            x:x,
            y:y,

            targetX:x+point.x*12,
            targetY:y+point.y*12,


            size:3,

            alpha:1

        });


    });


}



// Animate

function animate(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach((p,index)=>{


        p.x += (p.targetX-p.x)*0.05;
        p.y += (p.targetY-p.y)*0.05;


        p.alpha-=0.005;


        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle=
        `rgba(255,80,160,${p.alpha})`;


        ctx.fill();



        if(p.alpha<=0){

            particles.splice(index,1);

        }


    });


    requestAnimationFrame(animate);

}


animate();


// First firework

setTimeout(()=>{

    launchFirework();

},1000);


// Repeat

function randomFireworks(){

    launchFirework();

    let nextTime = 
    Math.random() * 3000 + 2000;

    setTimeout(
        randomFireworks,
        nextTime
    );

}


randomFireworks();
setTimeout(()=>{

    document
    .getElementById("title")
    .classList.add("show");

},4000);
setTimeout(()=>{

    document
    .getElementById("leftGif")
    .classList.add("show");


    document
    .getElementById("rightGif")
    .classList.add("show");


},6000);
const heartContainer =
document.getElementById("heartContainer");


function createFloatingHeart(){


    const heart =
document.createElement("div");

heart.className="floatingHeart";

heart.innerHTML = `
<svg viewBox="0 0 32 29.6">
<path d="M23.6,0c-3.4,0-6.4,2.1-7.6,5.1
C14.8,2.1,11.8,0,8.4,0
C3.8,0,0,3.8,0,8.4
c0,9.5,16,21.2,16,21.2
s16-11.7,16-21.2
C32,3.8,28.2,0,23.6,0z"/>
</svg>
`;


    heart.style.left =
    Math.random()*100 + "vw";


    let size =
    Math.random()*35 + 10;


    heart.style.width=size+"px";
    heart.style.height=size+"px";


    heart.style.animationDuration =
    (Math.random()*5+5)+"s";


    heartContainer.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },10000);


}



setInterval(()=>{

    createFloatingHeart();

},300);
const starContainer =
document.getElementById("starContainer");


function createStar(){


    const star =
    document.createElement("div");


    star.className="star";


    star.style.left =
    Math.random()*100+"vw";


    star.style.top =
    Math.random()*100+"vh";


    let size =
    Math.random()*3+1;


    star.style.width=size+"px";

    star.style.height=size+"px";


    star.style.animationDelay =
    Math.random()*3+"s";


    starContainer.appendChild(star);

}



for(let i=0;i<120;i++){

    createStar();

}
setTimeout(()=>{


    const replay =
    document.getElementById("replayContainer");


    replay.style.opacity="1";

    replay.style.transform="translateY(0)";


},9000);



document
.getElementById("replayButton")
.addEventListener("click",()=>{


    window.location.href="index.html";


});