document.addEventListener("DOMContentLoaded", () => {

  const testimonials = document.querySelectorAll(".testimonial");
  const nextBtn = document.querySelector(".t-next");
  const prevBtn = document.querySelector(".t-prev");

  let index = 0;
  let interval;

  function showSlide(i) {
    testimonials.forEach(t => t.classList.remove("active"));
    testimonials[i].classList.add("active");
  }

  function nextSlide() {
    index = (index + 1) % testimonials.length;
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + testimonials.length) % testimonials.length;
    showSlide(index);
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // 🔥 auto play
  function startAuto() {
    interval = setInterval(nextSlide, 4000);
  }

  function stopAuto() {
    clearInterval(interval);
  }

  startAuto();

  const box = document.querySelector(".testimonial-box");
  box.addEventListener("mouseenter", stopAuto);
  box.addEventListener("mouseleave", startAuto);

});