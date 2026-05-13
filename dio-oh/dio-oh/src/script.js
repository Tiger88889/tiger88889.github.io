const worldBtn = document.getElementById("theWorld");
const heavenBtn = document.getElementById("overHeaven");
const ohWorldBtn = document.getElementById("ohWorld");

const particles = document.getElementById("particles");
const flash = document.querySelector(".flash");
const overlay = document.querySelector(".overlay");
const dio = document.getElementById("dio");

let overHeaven = false;

/* particles */
function createParticles() {
  for (let i = 0; i < 80; i++) {
    const p = document.createElement("div");
    p.classList.add("particle", "normal");

    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (2 + Math.random() * 3) + "s";

    particles.appendChild(p);
  }
}
createParticles();

/* ===================== */
/* ⏱ THE WORLD */
/* ===================== */
worldBtn.addEventListener("click", () => {

  if (overHeaven) return;

  flash.style.opacity = "1";
  setTimeout(() => flash.style.opacity = "0", 120);

  overlay.style.background = "rgba(0,100,255,0.15)";

  document.querySelectorAll(".particle").forEach(p => {
    p.classList.add("blue");
    p.classList.remove("gold");
  });

  document.body.classList.add("freeze");

  setTimeout(() => {

    overlay.style.background = "transparent";
    document.body.classList.remove("freeze");

    document.querySelectorAll(".particle").forEach(p => {
      p.classList.remove("blue");
    });

  }, 5000);
});

/* ===================== */
/* ☁️ OVERHEAVEN */
/* ===================== */
heavenBtn.addEventListener("click", () => {

  overHeaven = !overHeaven;

  if (overHeaven) {

    document.body.classList.add("overHeaven");

    dio.src = "https://i.ibb.co/ynvJcfQQ/1687628305411.webp";

    document.querySelectorAll(".particle").forEach(p => {
      p.classList.add("over");
      p.classList.remove("normal");
      p.classList.remove("blue");
    });

  } else {

    document.body.classList.remove("overHeaven");

    dio.src = "https://i.ibb.co/TBxTpN2m/artworks-Z9n-Frg-Sk-MVzz-PHg-C-k5-HSGA-t500x500-removebg-preview.png";

    document.querySelectorAll(".particle").forEach(p => {
      p.classList.remove("over");
      p.classList.add("normal");
    });
  }
});

/* ===================== */
/* 🟡 OVERHEAVEN THE WORLD */
/* ===================== */
ohWorldBtn.addEventListener("click", () => {

  if (!overHeaven) return;

  document.body.classList.add("freeze");

  overlay.classList.add("goldScreen");

  document.querySelectorAll(".particle").forEach(p => {
    p.classList.add("gold");
    p.classList.remove("over");
  });

  for (let i = 0; i < 25; i++) {
    setTimeout(createGoldRing, i * 40);
  }

  setTimeout(() => {

    document.body.classList.remove("freeze");
    overlay.classList.remove("goldScreen");

    document.querySelectorAll(".particle").forEach(p => {
      p.classList.remove("gold");
      p.classList.add("over");
    });

  }, 3000);
});

/* ===================== */
/* 🟡 GOLD RINGS */
/* ===================== */
function createGoldRing() {
  const ring = document.createElement("div");

  ring.style.position = "fixed";
  ring.style.left = "50%";
  ring.style.top = "50%";
  ring.style.width = "10px";
  ring.style.height = "10px";
  ring.style.borderRadius = "50%";
  ring.style.border = "2px solid gold";
  ring.style.transform = "translate(-50%, -50%)";

  document.body.appendChild(ring);

  let size = 10;

  const anim = setInterval(() => {
    size += 22;
    ring.style.width = size + "px";
    ring.style.height = size + "px";

    if (size > 800) {
      clearInterval(anim);
      ring.remove();
    }
  }, 20);
}