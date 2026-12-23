
# FELM-E-LEARNING
### Learn. Develop. Achieve.

A modern online learning management platform designed to make quality education and professional development accessible to everyone.

---

## 1. Project Overview

**FELM-E-LEARNING** is a web-based learning platform that provides educational programs, technology training, professional development, and language courses through a single digital learning environment.

The platform supports both free and premium courses. Students can create accounts, explore available learning programs, enroll in courses, and monitor their learning progress.

All courses and educational materials are published and managed exclusively by authorized administrators.

### Vision

To make quality education, practical skills, and lifelong learning accessible through technology.

### Mission

To provide an organized, accessible, and reliable digital learning environment for students and professionals.

---

## 2. Learning Departments

FELM-E-LEARNING is organized into five major learning departments.

| Department | Description |
|---|---|
| University Education | University-level academic subjects and learning resources. |
| High School | Secondary school subjects and examination preparation. |
| Technology | Programming, computer science, software development, and digital technology. |
| Professional Skills | Business, communication, leadership, and workplace skills. |
| Languages | Language learning, grammar, vocabulary, and communication. |

---

## 3. Business Model

The platform uses a **Freemium Learning Model**.

### Free Courses
- Free student enrollment.
- Access to designated free learning materials.
- Learning progress tracking.
- Access to available learning activities.

### Premium Courses
- Paid enrollment.
- Access after payment verification.
- Premium learning materials.
- Additional learning resources and activities.

**Important:** Premium access must only be granted after payment has been verified by a trusted backend service.

---

## 4. Platform Features

### Student Features
- Student registration.
- Secure login and logout.
- Personal learning dashboard.
- Browse learning departments.
- Explore available courses.
- Enroll in free courses.
- Purchase premium courses.
- Track course progress.
- View enrolled courses.
- Access available certificates.

### Administrator Features
- Secure administrator authentication.
- Administrator dashboard.
- Create new courses.
- Edit existing courses.
- Publish and unpublish courses.
- Delete courses.
- Organize courses by department.
- Set courses as free or premium.
- Upload course materials.
- Manage student information.
- Monitor enrollments.
- Review payment records.

### Publishing Policy

Only authorized administrators can create, edit, publish, or remove courses.

Students cannot publish courses or promote their accounts to administrator status.

---

## 5. Technology Stack

FELM-E-LEARNING is designed using the following technologies.

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Design and responsive layouts |
| JavaScript | Website functionality |
| Firebase Authentication | User authentication |
| Cloud Firestore | Application database |
| Firebase Storage | Learning materials and file storage |
| Firebase Security Rules | Database and storage protection |
| Firebase Cloud Functions | Trusted backend operations |
| GitHub | Source code management |
| GitHub Pages | Frontend website hosting |

---

## 6. Project Structure

```text
FELM-E-LEARNING/
│
├── index.html
├── courses.html
├── login.html
├── register.html
├── dashboard.html
├── admin.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── images/
│   │
│   └── js/
│       ├── firebase.js
│       ├── auth.js
│       ├── courses.js
│       ├── dashboard.js
│       └── admin.js
│
├── firestore.rules
├── storage.rules
├── README.md
└── .gitignore
```

---

## 7. Getting Started

Follow these instructions to run the project.

### Step 1: Clone the Repository

```bash
git clone https://github.com/dkttubealish-ctrl/FELM-E-LEARNING.git
```

### Step 2: Open the Project

```bash
cd FELM-E-LEARNING
```

Open the project folder using Visual Studio Code.

### Step 3: Run the Website

Use the VS Code Live Server extension or another local static web server.

The homepage is:

```text
index.html
```

---

## 8. Firebase Backend Configuration

FELM-E-LEARNING uses Firebase for backend services.

### Step 1: Create a Firebase Project

1. Visit https://console.firebase.google.com/
2. Create a new Firebase project.
3. Use FELM-E-LEARNING as the project name if available.
4. Register a Web App.
5. Copy the Firebase configuration.

### Step 2: Enable Authentication

In Firebase Console:

1. Open Authentication.
2. Select Sign-in method.
3. Enable Email/Password authentication.

### Step 3: Create Firestore Database

1. Open Firestore Database.
2. Create a database.
3. Configure its security rules before production use.

### Step 4: Enable Firebase Storage

Enable Firebase Storage if the platform needs to store:

- Course images.
- PDF documents.
- Learning materials.
- Other authorized educational resources.

### Step 5: Configure the Application

Add the Firebase Web App configuration to:

```text
assets/js/firebase.js
```

Never place Firebase Admin SDK credentials, private service-account keys, or payment secret keys in frontend files.

---

## 9. Database Design

The application is designed around the following Firestore collections.

### users

Stores student and administrator profile information.

```text
users/
  userId/
    fullName
    email
    role
    createdAt
```

Possible roles:

- student
- admin

Administrator privileges must be assigned through a trusted administrative process, not through public registration.

### courses

Stores course information.

```text
courses/
  courseId/
    title
    description
    department
    price
    courseType
    published
    thumbnail
    createdAt
    updatedAt
```

### enrollments

Stores student course enrollments.

```text
enrollments/
  enrollmentId/
    studentId
    courseId
    enrolledAt
    progress
    status
```

### payments

Stores payment transaction records.

```text
payments/
  paymentId/
    studentId
    courseId
    amount
    currency
    provider
    transactionReference
    status
    createdAt
```

Payment status must be updated only after trusted payment verification.

---

## 10. Security and Access Control

Security is essential for protecting students, administrators, course content, and payments.

The platform must follow these principles:

1. Students cannot assign themselves administrator privileges.
2. Only authorized administrators can manage courses.
3. Only published courses should be visible in the public course catalogue.
4. Students must only access their authorized enrollment records.
5. Students cannot mark their own premium payments as successful.
6. Payment verification must happen on a trusted backend.
7. Firebase Security Rules must enforce permissions independently of frontend JavaScript.
8. Sensitive credentials must never be published in the GitHub repository.

Administrator access should be established using Firebase Authentication and trusted administrator custom claims.

---

## 11. Payment Integration

The platform is designed to support premium course payments.

Potential payment providers can be evaluated for availability and suitability, including:

- Telebirr
- CBE Birr
- Bank payment integrations
- International card payment providers

These are planned integration options, not active payment integrations.

A trusted backend must verify payment transactions before granting premium course access.

---

## 12. Deployment

The frontend can be hosted using GitHub Pages.

### Deployment Steps

1. Push the project files to the GitHub repository.
2. Open the repository on GitHub.
3. Go to Settings.
4. Select Pages.
5. Choose the deployment branch and root directory.
6. Save the configuration.
7. Wait for GitHub Pages to publish the website.

### Website

https://dkttubealish-ctrl.github.io/FELM-E-LEARNING/

**Backend hosting:** Firebase services and, where required, Firebase Cloud Functions.

GitHub Pages hosts static frontend files; it does not execute trusted backend code.

---

## 13. Development Roadmap

| Phase | Development Task | Status |
|---|---|---|
| 1 | Project identity and structure | In progress |
| 2 | Responsive homepage | In progress |
| 3 | Course catalogue | Planned |
| 4 | Student registration and login | Planned |
| 5 | Firebase integration | Planned |
| 6 | Student dashboard | Planned |
| 7 | Administrator dashboard | Planned |
| 8 | Course management | Planned |
| 9 | Premium payment integration | Planned |
| 10 | Security rules and testing | Planned |
| 11 | Certificates and progress tracking | Planned |
| 12 | Production launch | Planned |

---

## 14. Quality Standards

FELM-E-LEARNING aims to provide:

- Responsive design for mobile, tablet, and desktop.
- Simple and accessible navigation.
- Organized educational content.
- Secure authentication.
- Reliable database operations.
- Protected administrator functionality.
- Clear free and premium course information.
- Maintainable and scalable code.

---

## 15. Contribution Policy

The platform's course publishing process is administrator-controlled.

Code contributions may be reviewed and approved by the project owner or authorized maintainers.

Unauthorized users cannot publish courses through the application.

---

## 16. Project Information

**Project Name:** FELM-E-LEARNING

**Platform Type:** Online Learning Management Platform

**Business Model:** Free and Premium Courses

**Course Publishing:** Administrator Only

**Frontend:** HTML, CSS, JavaScript

**Backend:** Firebase

**Repository:**  
https://github.com/dkttubealish-ctrl/FELM-E-LEARNING

**Website:**  
https://dkttubealish-ctrl.github.io/FELM-E-LEARNING/

---

## 17. License

Copyright (c) 2026 FELM-E-LEARNING.

All rights reserved unless a separate open-source license is added to this repository.

---

# FELM-E-LEARNING

### Learn. Develop. Achieve.

**Education for today. Skills for tomorrow.**
