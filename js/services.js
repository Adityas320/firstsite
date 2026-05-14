document.addEventListener("DOMContentLoaded", () => {

  const track = document.querySelector(".services-track");
  const cards = document.querySelectorAll(".card");

  const gap = 30;
  const cardWidth = cards[0].getBoundingClientRect().width + gap;
  const totalCards = cards.length;

  let index = 0;

  // 🔥 CLONE ALL CARDS
// 🔥 clone twice for smooth loop
cards.forEach(card => {
  track.appendChild(card.cloneNode(true));
});

cards.forEach(card => {
  track.appendChild(card.cloneNode(true));
});
  function slideNext() {
    index++;

    track.style.transition = "transform 0.6s ease-in-out";
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    // 🔁 PERFECT LOOP
    if (index === totalCards) {
      setTimeout(() => {
        track.style.transition = "none";

        // 🔥 shift back SAME POSITION (not zero jump visible)
        track.style.transform = `translateX(0px)`;

        index = 0;
      }, 600);
    }
  }

  let interval = setInterval(slideNext, 2500);

  track.addEventListener("mouseenter", () => clearInterval(interval));
  track.addEventListener("mouseleave", () => {
    interval = setInterval(slideNext, 2500);
  });

});
function updateActiveCard() {
  const allCards = document.querySelectorAll(".card");

  allCards.forEach(card => card.classList.remove("active"));

  const centerIndex = index + 1; // middle card
  if (allCards[centerIndex]) {
    allCards[centerIndex].classList.add("active");
  }
}
