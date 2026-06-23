// ❤️ Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "-20px";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let pos = -20;

    const fall = setInterval(() => {

        pos += 2;

        heart.style.top = pos + "px";

        if (pos > window.innerHeight) {
            clearInterval(fall);
            heart.remove();
        }

    }, 20);

}

setInterval(createHeart, 800);


// ✨ Sparkles

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.fontSize = "20px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "998";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);

}

setInterval(createSparkle, 1500);


// 📸 Slideshow

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {

    let current = 0;

    setInterval(() => {

        slides[current].classList.remove("active");

        current++;

        if (current >= slides.length) {
            current = 0;
        }

        slides[current].classList.add("active");

    }, 3000);

}


// 🧸 Teddy Bounce Animation

const teddy = document.querySelector(".teddy");

if (teddy) {

    let scale = 1;

    setInterval(() => {

        scale = scale === 1 ? 1.05 : 1;

        teddy.style.transform = `scale(${scale})`;

    }, 1000);

}


// 💖 Love Message

const loveMessage = document.getElementById("loveMessage");

if (loveMessage) {

    setInterval(() => {

        loveMessage.style.opacity =
            loveMessage.style.opacity === "0.5" ? "1" : "0.5";

    }, 700);

}


// 🎆 Confetti (if confetti.js exists)

function celebrate() {

    if (typeof confetti === "function") {

        confetti({
            particleCount: 200,
            spread: 100,
            origin: {
                y: 0.6
            }
        });

    }

}


// 🥺 Moving No Button

const noBtn = document.getElementById("noBtn");

if (noBtn) {

    noBtn.addEventListener("mouseover", () => {

        let x = Math.random() * 250 - 125;
        let y = Math.random() * 150 - 75;

        noBtn.style.transform =
            `translate(${x}px,${y}px)`;

    });

}


// ❤️ Yes Button

const yesBtn = document.getElementById("yesBtn");

if (yesBtn) {

    yesBtn.addEventListener("click", () => {

        celebrate();

        const msg = document.getElementById("loveMessage");

        if (msg) {

            msg.style.display = "block";

        }

    });

}