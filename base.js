// base.js

// =====================
// SECTION SCROLL HIGHLIGHT
// =====================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// =====================
// HIERARCHY HOVER FOCUS
// =====================
const cardTypes = document.querySelectorAll(".card-type");

cardTypes.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.borderColor = "#9bde53";
  });

  card.addEventListener("mouseleave", () => {
    card.style.borderColor = "rgba(255,255,255,0.1)";
  });
});

// =====================
// CARD PREVIEW AUTO LOOP
// =====================
const track = document.querySelector(".card-preview-track");

let position = 0;
let speed = 0.3; // makin kecil = makin halus

function autoScroll() {
  if (!track) return;

  position -= speed;

  const firstCard = track.children[0];
  const cardWidth = firstCard.offsetWidth + 16; // 16 = gap

  // reset pintar: pindahkan kartu ke belakang
  if (Math.abs(position) >= cardWidth) {
    position += cardWidth;
    track.appendChild(firstCard);
  }

  track.style.transform = `translateX(${position}px)`;
  requestAnimationFrame(autoScroll);
}

autoScroll();
