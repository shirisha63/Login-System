const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const message = document.getElementById("message");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const togglePassword = document.getElementById("togglePassword");

// Email validation using Regex
function validateEmail(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return regex.test(value);
}

// Password strength checker
password.addEventListener("input", function () {

    const value = password.value;

    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (value.length === 0) {
        strengthBar.style.width = "0";
        strengthText.textContent = "";
    }
    else if (score <= 2) {
        strengthBar.style.width = "30%";
        strengthBar.style.background = "red";
        strengthText.textContent = "Weak Password";
    }
    else if (score <= 4) {
        strengthBar.style.width = "65%";
        strengthBar.style.background = "orange";
        strengthText.textContent = "Medium Password";
    }
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthText.textContent = "Strong Password";
    }
});

// Show / Hide password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Login validation
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (!validateEmail(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
    }

    if (password.value.length < 8) {
        passwordError.textContent =
            "Password must contain at least 8 characters.";
        valid = false;
    }

    if (!valid) return;

    // Demo authentication
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        message.style.color = "red";
        message.textContent =
            "No account found. Please create an account first.";
        return;
    }

    if (
        email.value.trim().toLowerCase() !== savedUser.email ||
        password.value !== savedUser.password
    ) {
        message.style.color = "red";
        message.textContent = "Invalid email or password!";
        return;
    }

    // Session persistence
    if (document.getElementById("remember").checked) {
        localStorage.setItem("loggedIn", "true");
    } else {
        sessionStorage.setItem("loggedIn", "true");
    }

    message.style.color = "green";
    message.textContent = "Login successful!";

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1000);

});

// Create account
document.getElementById("registerLink").addEventListener("click", function (e) {

    e.preventDefault();

    const newEmail = prompt("Enter your email address:");
    if (!newEmail) return;

    if (!validateEmail(newEmail.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    const newPassword = prompt("Create a password (minimum 8 characters):");

    if (!newPassword || newPassword.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    const user = {
        email: newEmail.trim().toLowerCase(),
        password: newPassword
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully! Now login.");

});