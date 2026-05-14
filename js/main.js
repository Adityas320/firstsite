// 🔥 LOAD NAVBAR
fetch("components/navbar.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("navbar").innerHTML = data;
    initNavbar();
  });

// 🔥 LOAD FOOTER
fetch("components/footer.html")
  .then(res => res.text())
  .then(data => {
    document.body.insertAdjacentHTML("beforeend", data);

    // 👉 Footer JS must run AFTER footer loads
    setupFooterMail();
  });


// 🔥 SCROLL ANIMATION (MAIN FIX)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-up").forEach(el => {
  observer.observe(el);
});


// 🔥 STAGGER EFFECT (FOR FEATURES)
document.querySelectorAll(".feature").forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.15}s`;
});


// 🔥 FOOTER MAIL FUNCTION (CLEAN)
function setupFooterMail() {
  const btn = document.getElementById("sendMailBtn");
  const input = document.querySelector(".footer-email");

  if (!btn || !input) return;

  btn.addEventListener("click", () => {
    const email = input.value.trim();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    const subject = encodeURIComponent("New Inquiry from Website");
    const body = encodeURIComponent(
`Hello Team,

I would like to connect.

My Email: ${email}

Thanks`
    );

    window.location.href =
      `mailto:info@mycompany.com?subject=${subject}&body=${body}`;
  });

  // ENTER key support
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      btn.click();
    }
  });
}
