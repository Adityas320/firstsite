document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".hero .slide");
const dots = document.querySelectorAll(".hero .dot");

  let index = 0;

  function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  // 🔥 AUTO SLIDE
  setInterval(nextSlide, 3000);

  // DOT CLICK
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      showSlide(index);
    });
  });

});
document.addEventListener("mousemove", (e) => {
  const hero = document.querySelector(".hero");
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  hero.style.backgroundPosition = `${50 + x * 5}% ${50 + y * 5}%`;
});
// 🔥 PREMIUM HERO SCROLL EFFECT
// 🔥 CLEAN PREMIUM SCROLL EFFECT
window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  const heroContent = document.querySelector(".hero-content");
  const slides = document.querySelectorAll(".slide");

  // ✅ TEXT PARALLAX (main premium feel)
  if (heroContent) {
    heroContent.style.transform =
      `translateY(calc(-50% + ${scroll * 0.2}px))`;
  }

  // ✅ VERY SUBTLE BACKGROUND DEPTH
  slides.forEach(slide => {
    slide.style.transform = `translateY(${scroll * 0.05}px)`;
  });
});
document.addEventListener("DOMContentLoaded", () => {

  const heroBtn = document.getElementById("hero-btn");
  const ctaSection = document.getElementById("cta");
  const ctaButton = document.querySelector(".cta button");

  if (heroBtn && ctaSection) {
    heroBtn.addEventListener("click", () => {

      // 🔥 Smooth scroll
      ctaSection.scrollIntoView({
        behavior: "smooth"
      });

      // 🔥 Highlight after scroll delay
      setTimeout(() => {
        ctaButton.classList.add("highlight");

        setTimeout(() => {
          ctaButton.classList.remove("highlight");
        }, 3000); // 3 sec
      }, 700); // wait for scroll
    });
  }

});