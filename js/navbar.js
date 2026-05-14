document.addEventListener("DOMContentLoaded", () => {

 function initNavbar() {

  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const links = document.querySelectorAll(".nav-links a");

  // 🔥 ACTIVE PAGE
  let currentPage = window.location.pathname.split("/").pop();

// 🔥 FIX for index
if (currentPage === "") {
  currentPage = "index.html";
}

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // 🔥 SCROLL EFFECT
  function updateNavbar() {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  updateNavbar();
  window.addEventListener("scroll", updateNavbar);
}

  // 🔥 DELAY FIX (VERY IMPORTANT)
  setTimeout(initNavbar, 100);

});
document.getElementById("sendMailBtn").addEventListener("click", () => {

  const email = document.getElementById("userEmail").value;

  if (!email) {
    alert("Please enter your email");
    return;
  }

  const yourEmail = "info@yourcompany.com";

  const subject = encodeURIComponent("New Inquiry from Website");
  const body = encodeURIComponent(`Hello,\n\nMy email is: ${email}\nI want to get in touch.`);

  window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;

});
document.getElementById("userEmail").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    document.getElementById("sendMailBtn").click();
  }
});
const navbar = document.querySelector(".navbar");
const logo = document.getElementById("navbar-logo");

window.addEventListener("scroll", () => {

  if (window.scrollY > 10) {

    navbar.classList.add("scrolled");

    // DARK LOGO
    logo.src = "../assets/images/icon-dark.png";

  } else {

    navbar.classList.remove("scrolled");

    // LIGHT LOGO
    logo.src = "../assets/images/icon-light.png";

  }

});