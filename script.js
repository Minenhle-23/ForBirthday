function nextPage(current, next) {

    document.getElementById(
        "page" + current
    ).classList.remove("active");

    document.getElementById(
        "page" + next
    ).classList.add("active");
}

/* COUNTDOWN */

const targetDate =
    new Date("June 15, 2026 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor(
            (distance %
            (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );

    document.getElementById(
        "countdown"
    ).innerText =

        `${days} days and ${hours} hours until we meet again 💖`;

}, 1000);

/* CONFETTI */

const canvas =
    document.getElementById("confetti");

const ctx =
    canvas.getContext("2d");

canvas.width =
    window.innerWidth;

canvas.height =
    window.innerHeight;

const pieces = [];

for(let i = 0; i < 100; i++) {

    pieces.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height,

        radius: Math.random() * 6 + 2,

        speed: Math.random() * 3 + 1
    });
}

function drawConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "white";

    pieces.forEach(p => {

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        p.y += p.speed;

        if(p.y > canvas.height) {

            p.y = 0;
        }
    });

    requestAnimationFrame(drawConfetti);
}

drawConfetti();