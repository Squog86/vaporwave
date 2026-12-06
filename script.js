document.addEventListener("DOMContentLoaded", () => {
  // 1. DOM INTERACTION (querySelector + addEventListener)
  const themeToggle = document.querySelector("#theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isActive = document.body.classList.toggle("mallsoft-mode");
      themeToggle.setAttribute("aria-pressed", String(isActive));
      themeToggle.textContent = isActive
        ? "Switch to Classic Vaporwave"
        : "Switch to Mallsoft Mode";
    });
  }

  // 2. ACCESSIBLE FORM VALIDATION (matches your exact about.html IDs)
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  const fields = [
    { id: "sender-name", errorId: "name-error", msg: "Please enter your name." },
    { id: "sender-email", errorId: "email-error", msg: "Please enter a valid email address." },
    { id: "sender-message", errorId: "message-error", msg: "Please enter a message." }
  ];

  function validateField(field) {
    const input = document.querySelector(`#${field.id}`);
    const errorSpan = document.querySelector(`#${field.errorId}`);
    if (!input || !errorSpan) return true;

    const value = input.value.trim();
    const isInvalid =
      !value || (input.type === "email" && (!value.includes("@") || !value.includes(".")));

    if (isInvalid) {
      input.setAttribute("aria-invalid", "true");
      errorSpan.textContent = field.msg;
      return false;
    } else {
      input.removeAttribute("aria-invalid");
      errorSpan.textContent = "";
      return true;
    }
  }

  if (contactForm) {
    // Clear error messages automatically as the user fixes input
    fields.forEach((field) => {
      const input = document.querySelector(`#${field.id}`);
      if (input) {
        input.addEventListener("input", () => validateField(field));
      }
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      fields.forEach((field) => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (isValid) {
        if (formStatus) {
          formStatus.textContent = "Thank you! Your album recommendation has been validated.";
        }
        contactForm.reset();
      } else if (formStatus) {
        formStatus.textContent = "Please fix the highlighted errors above.";
      }
    });
  }
});
