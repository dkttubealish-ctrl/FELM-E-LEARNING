
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// =================================
// PAGE ELEMENTS
// =================================

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const logoutButton = document.getElementById("logoutButton");

const dashboard = document.getElementById("studentDashboard");
const loadingElement = document.getElementById("dashboardLoading");

// =================================
// DISPLAY MESSAGES
// =================================

function showMessage(message, type = "error") {
  const messageElement = document.getElementById("message");

  if (!messageElement) return;

  messageElement.textContent = message;
  messageElement.className = "message " + type;
}

// =================================
// FIREBASE ERROR MESSAGES
// =================================

function getErrorMessage(error) {
  const errors = {
    "auth/email-already-in-use":
      "This email is already registered. Please log in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password must contain at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/user-disabled":
      "This account has been disabled.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/network-request-failed":
      "Network error. Check your internet connection."
  };

  return errors[error.code] ||
    "Something went wrong. Please try again.";
}

// =================================
// STUDENT REGISTRATION
// =================================

if (registerForm) {

  registerForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const fullName =
      document.getElementById("fullName").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const confirmPassword =
      document.getElementById("confirmPassword").value;

    const submitButton =
      registerForm.querySelector('button[type="submit"]');

    // Validate full name
    if (fullName.length < 2) {
      showMessage("Please enter your full name.");
      return;
    }

    // Validate passwords
    if (password !== confirmPassword) {
      showMessage("Your passwords do not match.");
      return;
    }

    if (password.length < 6) {
      showMessage("Password must be at least 6 characters.");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Creating account...";

    try {

      // Create Firebase account
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      // Save student's name
      await updateProfile(userCredential.user, {
        displayName: fullName
      });

      showMessage("Registration successful!", "success");

      // Open dashboard
      window.location.replace("dashboard.html");

    } catch (error) {

      showMessage(getErrorMessage(error));

      submitButton.disabled = false;
      submitButton.textContent = "Create Account";

    }

  });

}

// =================================
// STUDENT LOGIN
// =================================

if (loginForm) {

  loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const submitButton =
      loginForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Logging in...";

    try {

      // Authenticate student
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      showMessage("Login successful!", "success");

      // Open dashboard
      window.location.replace("dashboard.html");

    } catch (error) {

      showMessage(getErrorMessage(error));

      submitButton.disabled = false;
      submitButton.textContent = "Login";

    }

  });

}

// =================================
// CHECK AUTHENTICATION STATUS
// =================================

onAuthStateChanged(auth, (user) => {

  // Hide dashboard loading message
  if (loadingElement) {
    loadingElement.hidden = true;
  }

  // Protect dashboard from logged-out users
  if (dashboard && !user) {

    window.location.replace("login.html");
    return;

  }

  // Redirect logged-in students away from login/register
  if (user && (registerForm || loginForm)) {

    window.location.replace("dashboard.html");
    return;

  }

  // Display authenticated student's information
  if (dashboard && user) {

    const nameElement =
      document.getElementById("studentName");

    const emailElement =
      document.getElementById("studentEmail");

    if (nameElement) {
      nameElement.textContent =
        user.displayName || "Student";
    }

    if (emailElement) {
      emailElement.textContent =
        user.email || "";
    }

    // Show dashboard
    dashboard.hidden = false;

  }

});

// =================================
// STUDENT LOGOUT
// =================================

if (logoutButton) {

  logoutButton.addEventListener("click", async () => {

    logoutButton.disabled = true;
    logoutButton.textContent = "Logging out...";

    try {

      await signOut(auth);

      window.location.replace("login.html");

    } catch (error) {

      alert(getErrorMessage(error));

      logoutButton.disabled = false;
      logoutButton.textContent = "Logout";

    }

  });

}
