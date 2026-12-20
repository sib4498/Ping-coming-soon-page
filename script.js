const form = document.getElementById("notify-form");
const emailInput = document.getElementById("email");
const inputGroup = emailInput.closest(".input-group");
const errorMessage = document.getElementById("email-error");

const EMPTY_MESSAGE = "Whoops! It looks like you forgot to add your email";
const INVALID_MESSAGE = "Please provide a valid email address";

// Matches standard name@host.tld structure
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showError(message) {
  inputGroup.classList.add("error");
  emailInput.setAttribute("aria-invalid", "true");
  errorMessage.textContent = message;
}

function clearError() {
  inputGroup.classList.remove("error");
  emailInput.removeAttribute("aria-invalid");
  errorMessage.textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = emailInput.value.trim();

  if (value === "") {
    showError(EMPTY_MESSAGE);
    emailInput.focus();
    return;
  }

  if (!emailRegex.test(value)) {
    showError(INVALID_MESSAGE);
    emailInput.focus();
    return;
  }

  clearError();
  emailInput.value = "";
});

emailInput.addEventListener("input", () => {
  if (inputGroup.classList.contains("error")) {
    clearError();
  }
});
