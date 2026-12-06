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

  // 2. ACCESSIBLE FORM VALIDATION (no alert())
  const contactForm = document.querySelector("#contact-form");
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const formStatus = document.querySelector("#form-status");

  function setError(input, errorId, message) {
    const errorEl = document.querySelector(errorId);
    errorEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(input) {
    const val = input.value.trim();
    if (input === nameInput) {
      if (!val) {
        setError(nameInput, "#name-error", "Please enter your name.");
        return false;
      }
      setError(nameInput, "#name-error", "");
      return true;
    }

    if (input === emailInput) {
      if (!val) {
        setError(emailInput, "#email-error", "Please enter your email address.");
        return false;
      }
      if (!val.includes("@") || !val.includes(".")) {
        setError(emailInput, "#email-error", "Please enter a valid email (e.g., name@example.com).");
        return false;
      }
      setError(emailInput, "#email-error", "");
      return true;
    }

    if (input === messageInput) {
      if (!val) {
        setError(messageInput, "#message-error", "Please enter a message.");
        return false;
      }
      setError(messageInput, "#message-error", "");
      return true;
    }
    return true;
  }

  if (contactForm) {
    // Clear/re-check errors live as the user types
    [nameInput, emailInput, messageInput].forEach((field) => {
      field.addEventListener("input", () => validateField(field));
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const isNameValid = validateField(nameInput);
      const isEmailValid = validateField(emailInput);
      const isMessageValid = validateField(messageInput);

      if (isNameValid && isEmailValid && isMessageValid) {
        formStatus.textContent = "Message validated and ready to send!";
        contactForm.reset();
      } else {
        formStatus.textContent = "Please fix the errors above before submitting.";
      }
    });
  }

  // 3. OPTIONAL BONUS: API FETCH (GitHub Profile Card)
  const githubCard = document.querySelector("#github-card");
  if (githubCard) {
    fetch("https://api.github.com/users/Squog86")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load GitHub profile.");
        return response.json();
      })
      .then((data) => {
        githubCard.innerHTML = `
          <p><strong>Built by ${data.login}</strong> &bull; Public Repos: ${data.public_repos}</p>
        `;
      })
      .catch(() => {
        githubCard.textContent = "GitHub profile unavailable right now.";
      });
  }
});
