// FOOTER GLOW EFFECT
const footer = document.querySelector(".footer-section");
const glow = document.querySelector(".footer-glow");

if (footer && glow) {
  footer.addEventListener("mousemove", (e) => {
    const rect = footer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  });

  footer.addEventListener("mouseleave", () => {
    glow.style.opacity = 0;
  });

  footer.addEventListener("mouseenter", () => {
    glow.style.opacity = 0.8;
  });
}

// YELLOW DOT TRACKER
document.addEventListener('DOMContentLoaded', function () {
  const yellowDot = document.getElementById('yellowDot');
  const soilTextElements = document.querySelectorAll('.soil-text-track');

  if (!yellowDot) return;

  yellowDot.style.left = '0px';
  yellowDot.style.top = '0px';

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;

    let isOverTargetText = false;

    soilTextElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (mouseX >= rect.left && mouseX <= rect.right &&
          mouseY >= rect.top && mouseY <= rect.bottom) {
        isOverTargetText = true;
      }
    });

    yellowDot.style.opacity = isOverTargetText ? '1' : '0';
  });

  function animateDot() {
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;

    yellowDot.style.left = dotX + 'px';
    yellowDot.style.top = dotY + 'px';

    requestAnimationFrame(animateDot);
  }

  animateDot();

  document.addEventListener('mouseleave', function () {
    yellowDot.style.opacity = '0';
  });
});

// MOUNTAIN SCROLL EFFECT
const mountain = document.getElementById('mountainImg');
const heroSoil = document.getElementById('heroSoil');
const sectionWrapper = document.querySelector('.scroll-sections-wrapper');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY || window.pageYOffset;
  const heroHeight = heroSoil ? heroSoil.offsetHeight : 0;

  if (mountain) {
    const mountainMove = Math.min(scrollY * 0.7, heroHeight);
    mountain.style.transform = `translateY(${-mountainMove}px)`;
  }

  if (sectionWrapper && heroSoil) {
    const sectionMove = Math.min(scrollY * 0.9, heroHeight);
    sectionWrapper.style.transform = `translateY(${-sectionMove}px)`;

    if (scrollY > heroHeight * 1.1) {
      sectionWrapper.style.transform = 'translateY(0)';
    }
  }
});