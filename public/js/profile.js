// js/profile.js
import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// View management
function showView(viewId) {
  const views = [
    "not-logged-in",
    "login-container",
    "register-container",
    "logged-in",
  ];

  views.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.style.display = id === viewId ? "flex" : "none";
    }
  });
}

// Initialize profile page
document.addEventListener("DOMContentLoaded", function () {
  console.log("Profile page loaded");

  // Check auth state
  onAuthStateChanged(auth, (user) => {
    if (user) {
      // User is logged in
      showLoggedInView(user);
    } else {
      // User is not logged in
      showView("not-logged-in");
    }
  });

  // Show login form
  const showLoginBtn = document.getElementById("show-login-page");
  if (showLoginBtn) {
    showLoginBtn.addEventListener("click", () => {
      showView("login-container");
    });
  }

  const showRegisterBtn = document.getElementById("show-register-page");
  if (showRegisterBtn) {
    showRegisterBtn.addEventListener("click", () => {
      showView("register-container");
    });
  }

  const switchToRegister = document.getElementById("switch-to-register");
  if (switchToRegister) {
    switchToRegister.addEventListener("click", () => {
      showView("register-container");
      clearErrors();
    });
  }

  const switchToLogin = document.getElementById("switch-to-login");
  if (switchToLogin) {
    switchToLogin.addEventListener("click", () => {
      showView("login-container");
      clearErrors();
    });
  }

  const loginBtn = document.getElementById("profile-login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", handleLogin);
  }

  const registerBtn = document.getElementById("profile-register-btn");
  if (registerBtn) {
    registerBtn.addEventListener("click", handleRegister);
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout);
  }

  // Enter key support for login
  const loginEmail = document.getElementById("profile-login-email");
  const loginPassword = document.getElementById("profile-login-password");
  if (loginEmail && loginPassword) {
    [loginEmail, loginPassword].forEach((input) => {
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          handleLogin();
        }
      });
    });
  }

  // Enter key support for register
  const registerUsername = document.getElementById("profile-register-username");
  const registerEmail = document.getElementById("profile-register-email");
  const registerPassword = document.getElementById("profile-register-password");
  if (registerUsername && registerEmail && registerPassword) {
    [registerUsername, registerEmail, registerPassword].forEach((input) => {
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          handleRegister();
        }
      });
    });
  }
});

// Handle login
async function handleLogin() {
  const emailInput = document.getElementById("profile-login-email");
  const passwordInput = document.getElementById("profile-login-password");
  const errorElement = document.getElementById("profile-login-error");

  // Trim whitespace from inputs
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  console.log("Login attempt for:", email);

  if (!email || !password) {
    errorElement.textContent = "Please fill in all fields";
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errorElement.textContent = "Please enter a valid email address";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    clearForm("login");
    errorElement.textContent = "";
    console.log("Login successful!");
  } catch (error) {
    console.error("Login error:", error);
    console.error("Error code:", error.code);
    errorElement.textContent = getErrorMessage(error.code);
  }
}

async function handleRegister() {
  const usernameInput = document.getElementById("profile-register-username");
  const emailInput = document.getElementById("profile-register-email");
  const passwordInput = document.getElementById("profile-register-password");
  const errorElement = document.getElementById("profile-register-error");

  // Trim whitespace from inputs
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  console.log("Register attempt for:", email);

  if (!username || !email || !password) {
    errorElement.textContent = "Please fill in all fields";
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errorElement.textContent = "Please enter a valid email address";
    return;
  }

  if (password.length < 6) {
    errorElement.textContent = "Password must be at least 6 characters";
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: username,
    });

    clearForm("register");
    errorElement.textContent = "";
    console.log("Registration successful!");
  } catch (error) {
    console.error("Registration error:", error);
    console.error("Error code:", error.code);
    errorElement.textContent = getErrorMessage(error.code);
  }
}

// Handle logout
async function handleLogout() {
  try {
    await signOut(auth);
    showView("not-logged-in");
    console.log("Logout successful!");
  } catch (error) {
    console.error("Logout error:", error);
  }
}

// Show logged in view
function showLoggedInView(user) {
  showView("logged-in");

  const username = user.displayName || user.email.split("@")[0];
  const email = user.email;

  document.getElementById("profile-username").textContent = username;
  document.getElementById("profile-email").textContent = email;
}

// Clear form fields
function clearForm(type) {
  if (type === "login") {
    document.getElementById("profile-login-email").value = "";
    document.getElementById("profile-login-password").value = "";
  } else if (type === "register") {
    document.getElementById("profile-register-username").value = "";
    document.getElementById("profile-register-email").value = "";
    document.getElementById("profile-register-password").value = "";
  }
}

// Clear error messages
function clearErrors() {
  const loginError = document.getElementById("profile-login-error");
  const registerError = document.getElementById("profile-register-error");

  if (loginError) loginError.textContent = "";
  if (registerError) registerError.textContent = "";
}

// Get user-friendly error messages
function getErrorMessage(errorCode) {
  const errorMessages = {
    "auth/email-already-in-use": "Email is already registered",
    "auth/invalid-email": "Invalid email address format",
    "auth/operation-not-allowed": "Operation not allowed",
    "auth/weak-password": "Password is too weak",
    "auth/user-disabled": "This account has been disabled",
    "auth/user-not-found": "No account found with this email",
    "auth/wrong-password": "Incorrect password",
    "auth/invalid-credential": "Invalid email or password",
    "auth/too-many-requests": "Too many attempts. Please try again later",
  };

  return errorMessages[errorCode] || "An error occurred. Please try again.";
}
