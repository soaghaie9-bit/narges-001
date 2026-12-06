
const particles = document.getElementById("particles");
const enterButton = document.getElementById("enterButton");
const loadingScreen = document.getElementById("loadingScreen");
const mainContent = document.getElementById("mainContent");

// Create floating particles
for (let i = 0; i < 45; i++) {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 8 + "s";
    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particles.appendChild(particle);
}

// Enter QR experience
enterButton.addEventListener("click", () => {

    mainContent.style.display = "none";

    loadingScreen.classList.add("active");

    setTimeout(() => {
        window.location.href = "qr.html";
    }, 1800);

});
