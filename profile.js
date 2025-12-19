import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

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

  // Show register form
  const showRegisterBtn = document.getElementById("show-register-page");
  if (showRegisterBtn) {
    showRegisterBtn.addEventListener("click", () => {
      showView("register-container");
    });
  }

  // Switch to register from login
  const switchToRegister = document.getElementById("switch-to-register");
  if (switchToRegister) {
    switchToRegister.addEventListener("click", () => {
      showView("register-container");
      clearErrors();
    });
  }

  // Switch to login from register
  const switchToLogin = document.getElementById("switch-to-login");
  if (switchToLogin) {
    switchToLogin.addEventListener("click", () => {
      showView("login-container");
      clearErrors();
    });
  }

  // Login button handler
  const loginBtn = document.getElementById("profile-login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", handleLogin);
  }

  // Register button handler
  const registerBtn = document.getElementById("profile-register-btn");
  if (registerBtn) {
    registerBtn.addEventListener("click", handleRegister);
  }

  // Logout button handler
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
  const email = document.getElementById("profile-login-email").value;
  const password = document.getElementById("profile-login-password").value;
  const errorElement = document.getElementById("profile-login-error");

  if (!email || !password) {
    errorElement.textContent = "Please fill in all fields";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    clearForm("login");
    errorElement.textContent = "";
  } catch (error) {
    errorElement.textContent = getErrorMessage(error.code);
  }
}

// Handle register
async function handleRegister() {
  const username = document.getElementById("profile-register-username").value;
  const email = document.getElementById("profile-register-email").value;
  const password = document.getElementById("profile-register-password").value;
  const errorElement = document.getElementById("profile-register-error");

  if (!username || !email || !password) {
    errorElement.textContent = "Please fill in all fields";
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

    // Update user profile with username
    await updateProfile(userCredential.user, {
      displayName: username,
    });

    clearForm("register");
    errorElement.textContent = "";
  } catch (error) {
    errorElement.textContent = getErrorMessage(error.code);
  }
}

// Handle logout
async function handleLogout() {
  try {
    await signOut(auth);
    showView("not-logged-in");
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
    "auth/invalid-email": "Invalid email address",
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
