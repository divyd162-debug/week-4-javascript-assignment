# Week 4 – JavaScript Advanced & Student Management Dashboard

## Project Overview

This repository contains the complete **Week 4 Web Development Assignment**, built entirely with **HTML5**, **CSS3**, and **Vanilla ES6 JavaScript** (without any external frameworks, CSS libraries, Node.js backend, or database). It demonstrates core client-side JavaScript concepts—browser `localStorage`, JSON serialization, form validation, the Fetch API with `async/await`, and ES6 arrow functions—culminating in a full-featured **Student Management Dashboard** capstone project.

---

## Assignment Objectives

- Persist user data across page reloads using browser `localStorage` and JSON.
- Validate user inputs and email formats using JavaScript functions and regular expressions.
- Integrate a live external REST API using the browser `fetch()` API and handle loading and error states cleanly.
- Apply ES6 features (`let`, `const`, arrow functions, and `Array.prototype.filter()`).
- Build a responsive front-end **Student Management Dashboard** supporting full CRUD (Create, Read, Update, Delete) operations, dynamic statistics, search, and multi-criteria filtering.

---

## Technologies Used

- **HTML5**: Semantic page structure, forms, tables, and accessible dialogs.
- **CSS3**: Flexbox, CSS Grid, responsive media queries, card layouts, and subtle hover transitions.
- **Vanilla JavaScript (ES6)**: `let` / `const`, arrow functions, DOM manipulation, event listeners, regular expressions, `async/await`, `fetch()`, `JSON.stringify()`, `JSON.parse()`, and `localStorage`.

---

## Project Folder Structure

```text
week 4/
├── WEEK 4.pdf
├── practice set.pdf
├── .gitignore
├── index.html                  # Week 4 assignment landing page
├── README.md                   # Project documentation
├── practice/
│   ├── local-storage/          # Practice 1: Save & persist user name
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── email-validation/       # Practice 2: Email validation with RegEx
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── quotes-api/             # Practice 3: Random Quote Generator (DummyJSON API)
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   └── arrow-functions/        # Practice 4: Filter numbers > 50 with arrow function
│       ├── index.html
│       ├── style.css
│       └── script.js
└── student-dashboard/          # Capstone Option 1: Student Management Dashboard
    ├── index.html
    ├── style.css
    └── script.js
```

### Purpose of Important Files

- `index.html` (root): Central landing page linking to all four practice programs and the Student Management Dashboard.
- `practice/local-storage/*`: Demonstrates saving, retrieving, and removing a string value in `localStorage` under key `week4_userName`.
- `practice/email-validation/*`: Demonstrates validating email input using a regular expression and conditional checks without page reload.
- `practice/quotes-api/*`: Demonstrates fetching live JSON data from `https://dummyjson.com/quotes/random`, checking `response.ok`, and handling loading/error states.
- `practice/arrow-functions/*`: Demonstrates ES6 arrow functions with `Array.prototype.filter()` to filter numbers strictly greater than `50`.
- `student-dashboard/*`: Implements the complete Student Management Dashboard with CRUD operations, `localStorage` persistence under `week4_students`, search, filters, and responsive design.

---

## Part A – Practice Programs

### 1. localStorage Name Storage (`practice/local-storage/`)
- **Features**: Accepts a user's name, trims whitespace, ignores empty/whitespace-only entries, stores the name under `week4_userName`, displays `"Welcome, <Name>!"` automatically on page load/reload, and clears the saved name via **Clear Name**.
- **Key Methods**: `localStorage.setItem()`, `localStorage.getItem()`, `localStorage.removeItem()`, `String.prototype.trim()`.

### 2. Email Validation (`practice/email-validation/`)
- **Features**: Accepts an email address, handles empty input separately with a required-field message, checks format with a beginner-friendly regular expression (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), and displays `"Valid email address."` or `"Please enter a valid email address."` dynamically.

### 3. Random Quote Generator (`practice/quotes-api/`)
- **Features**: Automatically fetches a random quote on page load from `https://dummyjson.com/quotes/random` (no API key required) and fetches a new quote whenever **Generate New Quote** is clicked. Shows a loading message during requests and an error message if the network or API fails.
- **Note**: Requires an active internet connection because quotes are fetched live from DummyJSON (nothing is hardcoded).

### 4. Arrow Function Number Filter (`practice/arrow-functions/`)
- **Features**: Displays the original array `[12, 45, 67, 89, 23, 56, 90, 34, 50, 75]` and, when clicked, runs `numbers.filter(num => num > 50)` to produce `[67, 89, 56, 90, 75]`, strictly excluding `50`.

---

## Part B – Student Management Dashboard (`student-dashboard/`)

### Features
- **Navigation**: Sidebar navigation (and mobile drawer menu) with **Dashboard**, **Manage Students**, **Add Student**, and **About / Project Info**, plus a link back to the Week 4 landing page.
- **Dynamic Summary Cards**: Automatically computes **Total Students**, **Total Courses**, and **Total Departments** directly from the saved student array.
- **CRUD Operations**:
  - **Create (Add)**: Opens the Add Student modal, validates all required fields, checks email format, enforces unique Student IDs, saves to `localStorage`, and updates the table and cards.
  - **Read (Display)**: Renders student records in a clean, horizontally scrollable table.
  - **Update (Edit)**: Opens the same form pre-filled with the selected student's data and updates the existing record in place without creating duplicates.
  - **Delete**: Displays a confirmation dialog before deleting an individual student (or clearing all records) and updates `localStorage` immediately.
- **Search & Combined Filtering**:
  - Case-insensitive live search across **Name**, **Student ID**, and **Email**.
  - Dropdown filters for **Course**, **Department**, and **Academic Year** that combine together with the search query.
  - **Clear Filters** button and clear empty-state messages when no records exist or match.

---

## Key JavaScript Concepts Explained

### 1. Browser `localStorage`
`localStorage` is a Web Storage API that stores key-value string pairs directly inside the user's browser. Unlike `sessionStorage`, data in `localStorage` persists even after refreshing the page or closing and reopening the browser tab on the same origin (for example, `http://localhost:5500`).

### 2. JSON Parsing & Serialization (`JSON.stringify()` and `JSON.parse()`)
`localStorage` can only store plain strings. To save arrays of student objects:
- **Serialization**: `JSON.stringify(students)` converts the JavaScript array of objects into a JSON string before calling `localStorage.setItem("week4_students", ...)`.
- **Parsing**: `JSON.parse(localStorage.getItem("week4_students"))` converts the stored JSON string back into a JavaScript array when the dashboard loads (wrapped in a `try-catch` block to safely handle invalid data).

### 3. Fetch API & `async/await`
The `fetch()` function makes asynchronous HTTP requests to external APIs and returns a `Promise`. Using `async/await` lets asynchronous code read cleanly from top to bottom:
- `await fetch(url)` waits for the server response.
- Checking `response.ok` catches HTTP errors (e.g., 404 or 500).
- `await response.json()` parses the response body into a JavaScript object.
- `try-catch` catches network errors or thrown exceptions so the UI can show a helpful error message.

### 4. ES6 Variables (`let`, `const`) & Arrow Functions
- `const` is used for variables whose reference does not change (DOM elements, arrays, functions, storage keys).
- `let` is used for values that are reassigned over time (such as `students` or `editingRecordId`).
- Arrow functions (`(param) => { ... }`) provide concise syntax for callbacks such as `numbers.filter(num => num > 50)` and event handlers.

---

## How to Run the Project

No `npm install` or build step is required. Start a local static HTTP server from the `week 4` directory:

```bash
cd "week 4"
python3 -m http.server 5500
```

Then open your browser and visit:

```text
http://localhost:5500
```

> **Note:** `localStorage` data (the saved user name and student records) is scoped per browser origin (`http://localhost:5500`). Make sure to use the same host and port when testing persistence across reloads.

---

## Testing Instructions & Expected Functionality

1. **Practice 1 (`local-storage`)**: Save a name (e.g., `Divya`), reload the page to verify `"Welcome, Divya!"` stays visible, try submitting an empty/whitespace input to confirm it is rejected, and click **Clear Name** then reload to verify removal.
2. **Practice 2 (`email-validation`)**: Test valid emails (`student@gmail.com`, `divya@example.com`, `student@college.edu`), invalid emails (`studentgmail.com`, `student@`, `@gmail.com`), and empty input.
3. **Practice 3 (`quotes-api`)**: Confirm a quote loads automatically on open, click **Generate New Quote** to see the loading indicator and a new quote/author from DummyJSON, and verify offline/network failures display an error message.
4. **Practice 4 (`arrow-functions`)**: Verify `[12, 45, 67, 89, 23, 56, 90, 34, 50, 75]` renders on load and clicking **Filter Numbers Greater Than 50** outputs `[67, 89, 56, 90, 75]` (excluding `50`).
5. **Student Management Dashboard (`student-dashboard`)**: Add multiple students, test empty-form, invalid-email, and duplicate-ID validation, edit a record, cancel an edit, delete a record, cancel deletion, search by name/ID/email, combine Course/Department/Year filters, clear filters, verify summary card counts, and reload the page to confirm `localStorage` persistence.

---

## Limitations of `localStorage`

- **Browser & Origin Specific**: Data saved in one browser (or under `http://localhost:5500`) is not shared with other browsers, devices, or different ports/origins.
- **Storage Size Limit**: Typically capped at ~5 MB per origin.
- **Client-Side Only**: Data is stored locally in plain text and can be cleared by the user clearing browser site data; it is not suitable for sensitive or multi-user shared data without a backend database.
