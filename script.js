document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;
  let errors = document.querySelectorAll(".error");
  errors.forEach((error) => (error.textContent = ""));
  document
    .querySelectorAll("input, textarea")
    .forEach((el) => el.classList.remove("error-border"));

  let first = document.getElementById("first");
  if (first.value.trim() === "") {
    setError(first, "First name is required");
    valid = false;
  }

  let last = document.getElementById("last");
  if (last.value.trim() === "") {
    setError(last, "Last name is required");
    valid = false;
  }

  let email = document.getElementById("email");
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value.trim())) {
    setError(email, "Valid email is required");
    valid = false;
  }

  let query = document.querySelector("input[name='query']:checked");
  if (!query) {
    document.querySelector(".query .error").textContent =
      "Please select a query type";
    valid = false;
  }

  let message = document.getElementById("message");
  if (message.value.trim() === "") {
    setError(message, "Message cannot be empty");
    valid = false;
  }

  let consent = document.getElementById("consent");
  if (!consent.checked) {
    document.querySelector(".footer .error").textContent =
      "You must agree before submitting";
    valid = false;
  }

  if (valid) {
    document.getElementById("contactForm").reset();
    document.getElementById("successMessage").style.display = "block";
    setTimeout(() => {
      document.getElementById("successMessage").style.display = "none";
    }, 3000);
  }
});

function setError(element, message) {
  element.classList.add("error-border");
  element.parentElement.querySelector(".error").textContent = message;
}
