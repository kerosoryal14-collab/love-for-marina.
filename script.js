function checkPassword() {
  const pass = document.getElementById("password").value;
  if (pass === "14/2") {
    document.getElementById("passwordScreen").style.display = "none";
    document.getElementById("content").classList.remove("hidden");
  } else {
    alert("كلمة السر غلط 😅");
  }
}

function showFinalScene() {
  const scene = document.getElementById("afterVideo");
  scene.classList.remove("hidden");

  window.scrollTo({
    top: scene.offsetTop,
    behavior: "smooth"
  });

  createHearts();
}

function createHearts() {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 3 + Math.random() * 2 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
}