const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const bear = document.getElementById("bear");
const typewriter = document.getElementById("typewriter");
const nextBtn = document.getElementById("nextBtn");

const message = `Happy Girlfriend's Day, my love. ❤️

Ever since 4th June 2026, my life has been brighter because of you. Thank you for filling my days with happiness, love, and countless beautiful memories.

You are my biggest smile, my favorite person, and my greatest blessing. No matter where life takes us, I promise to always care for you, support you, and choose you.

This little surprise is just a small reminder of how much you mean to me.

I love you more than words can ever express.

Happy Girlfriend's Day, my beautiful. ❤️

Forever Yours,
Pawan`;

let started = false;

envelope.addEventListener("click", () => {

    if(started) return;

    started = true;

    envelope.classList.add("open");

   setTimeout(() => {

    // Hide the envelope after opening
    envelope.classList.add("hide");

    // Show the letter
    letter.classList.add("show");

    // Show the bear
    bear.classList.add("show");

    // Start typing
    typeWriter();

},700);
});

function typeWriter(){

    let i = 0;

    function typing(){

        if(i < message.length){

            typewriter.textContent += message.charAt(i);

            i++;

            setTimeout(typing,35);

        }

        else{

            nextBtn.classList.add("show");

        }

    }

    typing();

}

nextBtn.addEventListener("click", () => {

    window.location.href = "gallery.html";

});