import { auth } from "../firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

// Show/hide popup
export function showAuthPopup() {
  document.getElementById("auth-popup").style.display = "flex";
}

export function hideAuthPopup() {
  document.getElementById("auth-popup").style.display = "none";
}

// Switch between login and register forms
export function showLoginForm() {
  document.getElementById("register-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

export function showRegisterForm() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("register-form").style.display = "block";
}

// Register user
export async function registerUser(email, password, username) {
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

    console.log("User registered:", userCredential.user);
    hideAuthPopup();
    return { success: true };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: error.message };
  }
}

// Login user
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("User logged in:", userCredential.user);
    hideAuthPopup();
    return { success: true };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: error.message };
  }
}

// Logout user
export async function logoutUser() {
  try {
    await signOut(auth);
    console.log("User logged out");
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return { success: false, error: error.message };
  }
}

// Listen for auth state changes
export function initAuthListener() {
  onAuthStateChanged(auth, (user) => {
    const profileLink = document.querySelector(".li-profile a span");

    if (user) {
      // User is logged in
      const username = user.displayName || user.email.split("@")[0];
      profileLink.textContent = username;
      console.log("User is logged in:", user.email);
    } else {
      // User is logged out
      profileLink.textContent = "Profile";
      console.log("User is logged out");
    }
  });
}
