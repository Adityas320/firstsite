document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll(".industry");
  const contents = document.querySelectorAll(".content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");

      const target = document.getElementById(tab.dataset.id);
      target.classList.add("active");

    });
  });

});

function animateBar() {
  const bar = document.querySelector(".progress-bar");
  bar.style.width = "0%";

  setTimeout(() => {
    bar.style.width = "100%";
  }, 50);
}

setInterval(animateBar, 4000);