
import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  doc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// HTML elements
const adminLoading = document.getElementById("adminLoading");
const adminDashboard = document.getElementById("adminDashboard");
const adminName = document.getElementById("adminName");

const addCourseForm = document.getElementById("addCourseForm");
const adminMessage = document.getElementById("adminMessage");
const adminLogout = document.getElementById("adminLogout");

const coursePriceType = document.getElementById("coursePriceType");
const priceGroup = document.getElementById("priceGroup");
const coursePrice = document.getElementById("coursePrice");

// Display messages
function showMessage(message, type) {
  adminMessage.textContent = message;
  adminMessage.className = "admin-message " + type;
}

// Show or hide price input
coursePriceType.addEventListener("change", () => {
  const isPaid = coursePriceType.value === "paid";

  priceGroup.hidden = !isPaid;
  coursePrice.required = isPaid;

  if (!isPaid) {
    coursePrice.value = "";
  }
});

// Check administrator permission
onAuthStateChanged(auth, async (user) => {

  if (!user) {
    window.location.href = "./login.html";
    return;
  }

  try {
    const userDocument = await getDoc(
      doc(db, "users", user.uid)
    );

    if (!userDocument.exists()) {
      alert("Your student profile was not found.");
      await signOut(auth);
      window.location.href = "./login.html";
      return;
    }

    const userData = userDocument.data();

    if (userData.role !== "admin") {
      alert("Access denied. Administrator permission is required.");

      window.location.href = "./dashboard.html";
      return;
    }

    // Authorized administrator
    adminName.textContent =
      userData.fullName || user.displayName || "Administrator";

    adminLoading.hidden = true;
    adminDashboard.hidden = false;

  } catch (error) {
    console.error("Administrator verification error:", error);

    adminLoading.textContent =
      "Unable to verify administrator access. Please refresh.";
  }
});

// ADD NEW COURSE
addCourseForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const user = auth.currentUser;

  if (!user) {
    showMessage("Please log in again.", "error");
    return;
  }

  const title = document
    .getElementById("courseTitle")
    .value.trim();

  const description = document
    .getElementById("courseDescription")
    .value.trim();

  const category = document
    .getElementById("courseCategory")
    .value;

  const priceType = coursePriceType.value;

  const currency = document
    .getElementById("courseCurrency")
    .value;

  const status = document
    .getElementById("courseStatus")
    .value;

  const price = priceType === "paid"
    ? Number(coursePrice.value)
    : 0;

  if (!title || !description || !category) {
    showMessage("Please complete all required fields.", "error");
    return;
  }

  if (priceType === "paid" && (!Number.isFinite(price) || price <= 0)) {
    showMessage("Please enter a valid course price.", "error");
    return;
  }

  const submitButton = addCourseForm.querySelector(
    'button[type="submit"]'
  );

  submitButton.disabled = true;
  submitButton.textContent = "Saving Course...";

  try {
    // Verify administrator role again
    const userDocument = await getDoc(
      doc(db, "users", user.uid)
    );

    if (!userDocument.exists() ||
        userDocument.data().role !== "admin") {
      throw new Error("Administrator permission is required.");
    }

    // Save course in Firestore
    const courseData = {
      title: title,
      description: description,
      category: category,
      priceType: priceType,
      price: price,
      currency: currency,
      status: status,
      createdBy: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    const courseReference = await addDoc(
      collection(db, "courses"),
      courseData
    );

    showMessage(
      "Course saved successfully! Course ID: " +
      courseReference.id,
      "success"
    );

    addCourseForm.reset();

    priceGroup.hidden = true;
    coursePrice.required = false;

  } catch (error) {
    console.error("Course saving error:", error);

    showMessage(
      "Unable to save course: " + error.message,
      "error"
    );

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Add Course";
  }
});

// ADMIN LOGOUT
adminLogout.addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.href = "./login.html";

  } catch (error) {
    console.error("Logout error:", error);
    showMessage("Unable to log out. Please try again.", "error");
  }
});
