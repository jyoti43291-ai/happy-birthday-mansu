// PERSONALISE YOUR WEBSITE HERE
const BESTIE_NAME = "Mansiiii pookieee";
const YOUR_NICKNAME_FOR_HER = "mansuuuuuuu";
const YOUR_NAME = "Your favourite girl";

document.getElementById("bestieName").textContent =
  BESTIE_NAME === "Your Bestie's Name" ? "My Bestie" : BESTIE_NAME;
document.getElementById("letterName").textContent =
  BESTIE_NAME === "Your Bestie's Name" ? YOUR_NICKNAME_FOR_HER : BESTIE_NAME;
document.getElementById("senderName").textContent = YOUR_NAME;

// Floating hearts
const heartLayer = document.querySelector(".hearts");
function addHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = ["♡", "♥", "✧"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 14500);
}
setInterval(addHeart, 650);

// Birthday cake interaction
const cakeButton = document.getElementById("cakeButton");
const flame = document.getElementById("flame");
const wishMessage = document.getElementById("wishMessage");
let wished = false;
cakeButton.addEventListener("click", () => {
  wished = !wished;
  flame.style.display = wished ? "none" : "block";
  wishMessage.textContent = wished
    ? "Your wish is on its way! May all your dreams come true. ✨"
    : "Make a wish, birthday girl! ✨";
  if (wished) launchConfetti();
});

document.getElementById("surpriseButton").addEventListener("click", () => {
  document.getElementById("surpriseMessage").hidden = false;
  launchConfetti();
  document.getElementById("surpriseButton").textContent = "Surprise opened! 💗";
});

function launchConfetti() {
  const symbols = ["💗", "✨", "🎀", "💕", "🌸"];
  for (let i = 0; i < 35; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.position = "fixed";
    bit.style.left = Math.random() * 100 + "vw";
    bit.style.top = "-30px";
    bit.style.fontSize = (14 + Math.random() * 15) + "px";
    bit.style.zIndex = "10";
    bit.style.pointerEvents = "none";
    bit.style.transition = "transform 2.5s ease-in, opacity 2.5s";
    document.body.appendChild(bit);
    requestAnimationFrame(() => {
      bit.style.transform = `translateY(${window.innerHeight + 80}px) rotate(${Math.random()*500}deg)`;
      bit.style.opacity = "0";
    });
    setTimeout(() => bit.remove(), 2700);
  }
}
