document.addEventListener("DOMContentLoaded", () => {
  const nextBtn = document.getElementById("nextBtn");
  const backBtn = document.getElementById("backBtn");
  const step1 = document.querySelector(".step1");
  const step2 = document.querySelector(".step2");
  const userEmail = document.getElementById("userEmail");
  const emailInput = document.getElementById("email");
  const showPassword = document.getElementById("showPassword");
  const passwordInput = document.getElementById("password");

  // Next button → Step 2
  nextBtn.addEventListener("click", () => {
    if (emailInput.value.trim() !== "") {
      userEmail.textContent = emailInput.value;
      step1.classList.remove("active");
      step2.classList.add("active");
    }
  });

  // Back button → Step 1
  backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    step2.classList.remove("active");
    step1.classList.add("active");
  });

  // Show / Hide password
  showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
  });
});
