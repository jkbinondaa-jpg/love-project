function activateLoveMode() {
  // Change background
 document.body.style.background = "hsl(300, 25%, 72%)";
  // Show love message and photo
  document.getElementById("loveContainer").classList.remove("hidden");

  // Play music & voice (we’ll add audio next)
  const music = document.getElementById("music");
  const voice = document.getElementById("voice");
  if (music) music.play();
  if (voice) voice.play();

  // Start floating hearts
  createHearts();
}

function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "100%";
    heart.style.fontSize = "30px";
    heart.style.animation = "float 4s linear";
    document.body.appendChild(heart);

    // Remove heart after 4 seconds
    setTimeout(() => heart.remove(), 4000);
  }, 300);
}
