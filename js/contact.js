const btn = document.getElementById("goToForm");
const formSection = document.getElementById("contactForm");

btn.addEventListener("click", () => {

  formSection.scrollIntoView({
    behavior: "smooth"
  });

  setTimeout(() => {

    formSection.classList.add("highlight");

    setTimeout(() => {
      formSection.classList.remove("highlight");
    }, 1000);

  }, 600);

});


// 🔥 FORM SUBMIT

const contactForm = document.getElementById("contactFormData");

contactForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const formData = {
    name: contactForm.name.value,
    email: contactForm.email.value,
    phone: contactForm.phone.value,
    project: contactForm.project.value,
    message: contactForm.message.value
  };

  try {

    await fetch(
      "https://script.google.com/macros/s/AKfycbykA-VpRRuvzKLiSJ-WXbg9uHNog5Fs8-MAKFK-wdWvovy2JixHfKxeZZmY-sSYx0K-/exec",
      {
        method: "POST",
        body: JSON.stringify(formData)
      }
    );

    alert("Message Sent Successfully!");

    contactForm.reset();

  } catch (error) {

    alert("Something went wrong!");

    console.error(error);

  }

});