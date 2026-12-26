
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// HTML elements
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const logoutButton = document.getElementById("logoutButton");

const messageElement = document.getElementById("message");

const studentDashboard = document.getElementById("studentDashboard");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const dashboardLoading = document.getElementById("dashboardLoading");

// Prevent automatic redirect while registration is processing
let registrationInProgress = false;

// Display messages
function showMessage(message, type = "error") {
  if (!messageElement) return;

  messageElement.textContent = message;
  messageElement.className = "message " + type;
}

// Friendly Firebase error messages
function getErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/network-request-failed": "Network error. Check your internet connection."
  };

  return messages[error.code] || error.message || "Something went wrong.";
}

// STUDENT REGISTRATION
if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = document
      .getElementById("fullName")
      .value.trim();

    const email = document
      .getElementById("email")
      .value.trim();

    const password = document
      .getElementById("password")
      .value;

    const confirmPassword = document
      .getElementById("confirmPassword")
      .value;

    if (!fullName) {
      showMessage("Please enter your full name.");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.");
      return;
    }

    registrationInProgress = true;

    try {
      // Create Firebase Authentication account
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      // Save student's name in Authentication
      await updateProfile(user, {
        displayName: fullName
      });

      // Create student profile in Firestore
      await setDoc(doc(db, "users", user.uid), {
        fullName: fullName,
        email: user.email,
        role: "student",
        createdAt: serverTimestamp()
      });

      showMessage(
        "Registration successful! Redirecting...",
        "success"
      );

      window.location.href = "./dashboard.html";

    } catch (error) {
      console.error("Registration error:", error);

      // If the account was created but profile saving failed,
      // sign out so the student can try signing in again.
      if (auth.currentUser) {
        await signOut(auth);
      }

      showMessage(getErrorMessage(error));

    } finally {
      registrationInProgress = false;
    }
  });
}

// STUDENT LOGIN
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document
      .getElementById("email")
      .value.trim();

    const password = document
      .getElementById("password")
      .value;

    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      showMessage("Login successful!", "success");

      window.location.href = "./dashboard.html";

    } catch (error) {
      console.error("Login error:", error);
      showMessage(getErrorMessage(error));
    }
  });
}

// STUDENT LOGOUT
if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.href = "./login.html";

    } catch (error) {
      console.error("Logout error:", error);
      showMessage("Unable to log out. Please try again.");
    }
  });
}

// CHECK AUTHENTICATION STATE
onAuthStateChanged(auth, (user) => {

  // If student is not logged in
  if (!user) {
    if (dashboardLoading) {
      dashboardLoading.hidden = true;
    }

    if (studentDashboard) {
      studentDashboard.hidden = true;
    }

    if (window.location.pathname.endsWith("/dashboard.html")) {
      window.location.href = "./login.html";
    }

    return;
  }

  // Show student dashboard
  if (studentDashboard) {
    studentDashboard.hidden = false;
  }

  if (dashboardLoading) {
    dashboardLoading.hidden = true;
  }

  if (studentName) {
    studentName.textContent =
      user.displayName || "Student";
  }

  if (studentEmail) {
    studentEmail.textContent = user.email || "";
  }

  // Redirect logged-in users away from login/register pages
  const currentPage = window.location.pathname;

  if (
    !registrationInProgress &&
    (
      currentPage.endsWith("/login.html") ||
      currentPage.endsWith("/register.html")
    )
  ) {
    window.location.href = "./dashboard.html";
  }
});
