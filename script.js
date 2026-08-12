const loginBox = document.querySelector(".login-box");
const registerBox = document.querySelector(".register-box");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const message = document.getElementById("message");
const forgotPassword = document.getElementById("forgotPassword");

// Delete old saved username
localStorage.removeItem("rememberedUser");

// Show registration form
showRegister.addEventListener("click", function (event) {
  event.preventDefault();

  loginBox.classList.add("hidden");
  registerBox.classList.remove("hidden");
});

// Show login form
showLogin.addEventListener("click", function (event) {
  event.preventDefault();

  registerBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
});

// Show or hide password
document.querySelectorAll(".toggle-password").forEach(function (icon) {
  icon.addEventListener("click", function () {
    const input = this.parentElement.querySelector("input");

    if (input.type === "password") {
      input.type = "text";
      this.classList.remove("fa-eye");
      this.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      this.classList.remove("fa-eye-slash");
      this.classList.add("fa-eye");
    }
  });
});

// Display message
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
  message.style.display = "block";

  setTimeout(function () {
    message.className = "";
    message.style.display = "none";
  }, 3000);
}

// Login form submit
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("loginUser").value;

  // Do not save username
  localStorage.removeItem("rememberedUser");

  showMessage(`Welcome ${username}! Login successful.`, "success");
});

// Registration form submit
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const password = document.getElementById("registerPassword").value;
  const confirmPassword =
    document.getElementById("confirmPassword").value;

  if (password.length < 8) {
    showMessage(
      "Password must be at least 8 characters long.",
      "error"
    );
    return;
  }

  if (password !== confirmPassword) {
    showMessage(
      "Password and Confirm Password do not match.","error");
    return;
  }

  showMessage(
    "Registration successful! Please login now.","success");

  registerForm.reset();

  setTimeout(function () {
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
  }, 1200);
});

// Forgot password
forgotPassword.addEventListener("click", function (event) {
  event.preventDefault();

  const email = prompt("Enter your registered email address:");

  if (email) {
    showMessage("Password reset link has been sent to your email.","success");
    }
});