// js/auth-ui.js
import { auth } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Update sidebar profile link with user information
function updateSidebarProfile(user) {
  const profileLink = document.querySelector(".li-profile a");
  const profileSpan = profileLink ? profileLink.querySelector("span") : null;

  if (profileSpan) {
    if (user) {
      // User is logged in - show username
      const username = user.displayName || user.email.split("@")[0];
      profileSpan.textContent = username;
    } else {
      // User is logged out - show default text
      profileSpan.textContent = "Profile";
    }
  }
}

// Listen for authentication state changes
onAuthStateChanged(auth, (user) => {
  updateSidebarProfile(user);

  if (user) {
    console.log("User logged in:", user.email);
  } else {
    console.log("User logged out");
  }
});

// Export for use in other files if needed
export { updateSidebarProfile };
