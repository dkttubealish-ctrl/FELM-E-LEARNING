
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// STUDENT REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    message.textContent = "Creating your account...";

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: name
      });

      window.location.href = "dashboard.html";

    } catch (error) {
      message.textContent = error.message;
    }
  });
}

// STUDENT LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    message.textContent = "Logging in...";

    try {
      await signInWithEmailAndPassword(auth, email, password);

      window.location.href = "dashboard.html";

    } catch (error) {
      message.textContent = "Login failed: " + error.message;
    }
  });
}

// PROTECT STUDENT DASHBOARD
const dashboard = document.getElementById("studentDashboard");

if (dashboard) {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "login.html";
      return;
    }

    document.getElementById("studentName").textContent =
      user.displayName || "Student";

    document.getElementById("studentEmail").textContent =
      user.email || "";
  });
}

// STUDENT LOGOUT
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.href = "login.html";
    } catch (error) {
      alert("Could not log out: " + error.message);
    }
  });
}
