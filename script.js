const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const result = document.getElementById("result");
const buttons = document.getElementById("buttons");

noBtn.addEventListener("mouseover", () => {
  const maxX = buttons.offsetWidth - noBtn.offsetWidth;
  const maxY = buttons.offsetHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

yesBtn.addEventListener("click", () => {
  document.getElementById("question").classList.add("hidden");
  buttons.classList.add("hidden");
  result.classList.remove("hidden");
  launchConfetti();
});


function launchConfetti() {
  const colors = ["#ff4d6d", "#ff85a1", "#ffd700", "#ff6b6b", "#c9184a", "#ff99c8", "#a855f7", "#f472b6"];
  const shapes = ["circle", "square", "star"];
  const confettiCount = 150;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const size = Math.random() * 10 + 5;
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * 2 + 2;
    const rotation = Math.random() * 360;

    confetti.style.backgroundColor = color;
    confetti.style.width = size + "px";
    confetti.style.height = size + "px";
    confetti.style.left = left + "vw";
    confetti.style.animationDelay = delay + "s";
    confetti.style.animationDuration = duration + "s";
    confetti.style.transform = `rotate(${rotation}deg)`;

    if (shape === "circle") {
      confetti.style.borderRadius = "50%";
    } else if (shape === "star") {
      confetti.style.borderRadius = "2px";
      confetti.style.width = size * 0.6 + "px";
    }

    document.body.appendChild(confetti);

    // Remove confetti after animation ends
    setTimeout(() => confetti.remove(), (delay + duration) * 1000);
  }
}