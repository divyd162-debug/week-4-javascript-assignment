// localStorage key required for Week 4 Capstone
const STORAGE_KEY = "week4_students";

// Application state
let students = [];
let editingRecordId = null;
let pendingConfirmAction = null;

// Navigation & Layout elements
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const navItems = document.querySelectorAll(".nav-item[data-section]");
const navAddStudentBtn = document.getElementById("navAddStudentBtn");

const summarySection = document.getElementById("summarySection");
const recordsSection = document.getElementById("recordsSection");
const aboutSection = document.getElementById("aboutSection");

// Header & Toast elements
const openAddModalBtn = document.getElementById("openAddModalBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const toastBanner = document.getElementById("toastBanner");
const toastMessage = document.getElementById("toastMessage");
const closeToastBtn = document.getElementById("closeToastBtn");

// Summary Card elements
const totalStudentsCount = document.getElementById("totalStudentsCount");
const totalCoursesCount = document.getElementById("totalCoursesCount");
const totalDepartmentsCount = document.getElementById("totalDepartmentsCount");

// Search & Filter elements
const searchInput = document.getElementById("searchInput");
const courseFilter = document.getElementById("courseFilter");
const departmentFilter = document.getElementById("departmentFilter");
const yearFilter = document.getElementById("yearFilter");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const recordCountLabel = document.getElementById("recordCountLabel");

// Table elements
const studentTable = document.getElementById("studentTable");
const studentTableBody = document.getElementById("studentTableBody");
const emptyState = document.getElementById("emptyState");
const emptyStateMessage = document.getElementById("emptyStateMessage");

// Add / Edit Modal elements
const studentModal = document.getElementById("studentModal");
const modalTitle = document.getElementById("modalTitle");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelFormBtn = document.getElementById("cancelFormBtn");
const studentForm = document.getElementById("studentForm");
const formErrorBanner = document.getElementById("formErrorBanner");

const studentIdInput = document.getElementById("studentIdInput");
const studentNameInput = document.getElementById("studentNameInput");
const studentEmailInput = document.getElementById("studentEmailInput");
const studentCourseInput = document.getElementById("studentCourseInput");
const studentDepartmentInput = document.getElementById("studentDepartmentInput");
const studentYearInput = document.getElementById("studentYearInput");

// Confirmation Modal elements
const confirmModal = document.getElementById("confirmModal");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");
const closeConfirmBtn = document.getElementById("closeConfirmBtn");
const cancelConfirmBtn = document.getElementById("cancelConfirmBtn");
const proceedConfirmBtn = document.getElementById("proceedConfirmBtn");

// Load student records safely from localStorage
const loadStudentsFromStorage = () => {
    try {
        const rawData = localStorage.getItem(STORAGE_KEY);
        const parsedData = rawData ? JSON.parse(rawData) : [];
        students = Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
        console.error("Error reading student records from localStorage:", error);
        students = [];
    }
};

// Save current student array to localStorage as JSON
const saveStudentsToStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

// Show a temporary notification banner
const showToast = (message, type = "success") => {
    toastMessage.textContent = message;
    toastBanner.className = type === "info" ? "toast-banner info" : "toast-banner";
    toastBanner.hidden = false;
};

const hideToast = () => {
    toastBanner.hidden = true;
};

// Calculate and update summary statistics dynamically
const updateSummaryCards = () => {
    const uniqueCourses = [];
    const uniqueDepartments = [];

    students.forEach((student) => {
        if (student.course && !uniqueCourses.includes(student.course)) {
            uniqueCourses.push(student.course);
        }
        if (student.department && !uniqueDepartments.includes(student.department)) {
            uniqueDepartments.push(student.department);
        }
    });

    totalStudentsCount.textContent = students.length;
    totalCoursesCount.textContent = uniqueCourses.length;
    totalDepartmentsCount.textContent = uniqueDepartments.length;
    clearAllBtn.disabled = students.length === 0;
};

// Return students matching search query and selected filters
const getFilteredStudents = () => {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCourse = courseFilter.value;
    const selectedDepartment = departmentFilter.value;
    const selectedYear = yearFilter.value;

    return students.filter((student) => {
        const matchesSearch =
            query === "" ||
            student.name.toLowerCase().includes(query) ||
            student.studentId.toLowerCase().includes(query) ||
            student.email.toLowerCase().includes(query);

        const matchesCourse = selectedCourse === "" || student.course === selectedCourse;
        const matchesDepartment = selectedDepartment === "" || student.department === selectedDepartment;
        const matchesYear = selectedYear === "" || student.year === selectedYear;

        return matchesSearch && matchesCourse && matchesDepartment && matchesYear;
    });
};

// Render student rows in the table
const renderStudentsTable = () => {
    const filteredList = getFilteredStudents();
    studentTableBody.innerHTML = "";

    recordCountLabel.textContent = `Showing ${filteredList.length} of ${students.length} students`;

    if (filteredList.length === 0) {
        studentTable.hidden = true;
        emptyState.hidden = false;

        if (students.length === 0) {
            emptyStateMessage.textContent = "No student records found. Click '+ Add Student' to add your first student.";
        } else {
            emptyStateMessage.textContent = "No students match your current search or filter criteria.";
        }
        return;
    }

    studentTable.hidden = false;
    emptyState.hidden = true;

    filteredList.forEach((student) => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        const idBadge = document.createElement("span");
        idBadge.className = "id-badge";
        idBadge.textContent = student.studentId;
        idCell.appendChild(idBadge);

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = student.email;

        const courseCell = document.createElement("td");
        const courseBadge = document.createElement("span");
        courseBadge.className = "course-badge";
        courseBadge.textContent = student.course;
        courseCell.appendChild(courseBadge);

        const departmentCell = document.createElement("td");
        departmentCell.textContent = student.department;

        const yearCell = document.createElement("td");
        yearCell.textContent = student.year;

        const actionsCell = document.createElement("td");
        const actionWrapper = document.createElement("div");
        actionWrapper.className = "action-buttons";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-action btn-edit";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => openEditModal(student.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-action btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => requestDeleteStudent(student));

        actionWrapper.appendChild(editBtn);
        actionWrapper.appendChild(deleteBtn);
        actionsCell.appendChild(actionWrapper);

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(emailCell);
        row.appendChild(courseCell);
        row.appendChild(departmentCell);
        row.appendChild(yearCell);
        row.appendChild(actionsCell);

        studentTableBody.appendChild(row);
    });
};

// Refresh both summary statistics and table
const refreshDashboard = () => {
    updateSummaryCards();
    renderStudentsTable();
};

// Clear form error styles and banner
const clearFormErrors = () => {
    formErrorBanner.textContent = "";
    formErrorBanner.hidden = true;
    const fields = [
        studentIdInput,
        studentNameInput,
        studentEmailInput,
        studentCourseInput,
        studentDepartmentInput,
        studentYearInput
    ];
    fields.forEach((field) => field.classList.remove("input-invalid"));
};

// Show validation error in the Add/Edit form
const showFormError = (message, invalidField) => {
    formErrorBanner.textContent = message;
    formErrorBanner.hidden = false;
    if (invalidField) {
        invalidField.classList.add("input-invalid");
        invalidField.focus();
    }
};

// Open Add Student modal
const openAddModal = () => {
    editingRecordId = null;
    modalTitle.textContent = "Add New Student";
    studentForm.reset();
    clearFormErrors();
    studentModal.hidden = false;
    studentIdInput.focus();
};

// Open Edit Student modal pre-filled with existing student data
const openEditModal = (recordId) => {
    const student = students.find((item) => item.id === recordId);
    if (!student) return;

    editingRecordId = recordId;
    modalTitle.textContent = "Edit Student";
    clearFormErrors();

    studentIdInput.value = student.studentId;
    studentNameInput.value = student.name;
    studentEmailInput.value = student.email;
    studentCourseInput.value = student.course;
    studentDepartmentInput.value = student.department;
    studentYearInput.value = student.year;

    studentModal.hidden = false;
    studentNameInput.focus();
};

const closeStudentModal = () => {
    studentModal.hidden = true;
    editingRecordId = null;
    clearFormErrors();
};

// Validate email format using a clear beginner-friendly regex
const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
};

// Generate a unique numeric internal id
const generateInternalId = () => {
    if (students.length === 0) return 1;
    const maxId = students.reduce((max, item) => (item.id > max ? item.id : max), 0);
    return maxId + 1;
};

// Handle Add / Edit Student form submission
const handleStudentFormSubmit = (event) => {
    event.preventDefault();
    clearFormErrors();

    const studentId = studentIdInput.value.trim();
    const name = studentNameInput.value.trim();
    const email = studentEmailInput.value.trim();
    const course = studentCourseInput.value;
    const department = studentDepartmentInput.value;
    const year = studentYearInput.value;

    if (studentId === "") {
        showFormError("Student ID is required.", studentIdInput);
        return;
    }

    if (name === "") {
        showFormError("Full Name is required and cannot be blank.", studentNameInput);
        return;
    }

    if (email === "") {
        showFormError("Email Address is required.", studentEmailInput);
        return;
    }

    if (!isValidEmail(email)) {
        showFormError("Please enter a valid email address.", studentEmailInput);
        return;
    }

    if (course === "") {
        showFormError("Please select a Course.", studentCourseInput);
        return;
    }

    if (department === "") {
        showFormError("Please select a Department.", studentDepartmentInput);
        return;
    }

    if (year === "") {
        showFormError("Please select an Academic Year.", studentYearInput);
        return;
    }

    // Check that Student ID is unique (ignoring current record when editing)
    const duplicateStudent = students.find(
        (item) =>
            item.studentId.toLowerCase() === studentId.toLowerCase() &&
            item.id !== editingRecordId
    );

    if (duplicateStudent) {
        showFormError(`Student ID "${studentId}" already exists. Please use a unique Student ID.`, studentIdInput);
        return;
    }

    if (editingRecordId !== null) {
        // Update existing student record
        students = students.map((item) => {
            if (item.id === editingRecordId) {
                return {
                    id: item.id,
                    studentId,
                    name,
                    email,
                    course,
                    department,
                    year
                };
            }
            return item;
        });

        saveStudentsToStorage();
        refreshDashboard();
        closeStudentModal();
        showToast(`Student "${name}" (${studentId}) updated successfully.`);
    } else {
        // Create new student record
        const newStudent = {
            id: generateInternalId(),
            studentId,
            name,
            email,
            course,
            department,
            year
        };

        students.push(newStudent);
        saveStudentsToStorage();
        refreshDashboard();
        closeStudentModal();
        showToast(`Student "${name}" (${studentId}) added successfully.`);
    }
};

// Open confirmation modal for single deletion or clear-all
const openConfirmModal = (title, message, confirmLabel, onConfirm) => {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    proceedConfirmBtn.textContent = confirmLabel;
    pendingConfirmAction = onConfirm;
    confirmModal.hidden = false;
};

const closeConfirmModal = () => {
    confirmModal.hidden = true;
    pendingConfirmAction = null;
};

const requestDeleteStudent = (student) => {
    openConfirmModal(
        "Confirm Student Deletion",
        `Are you sure you want to delete ${student.name} (${student.studentId})? This action cannot be undone.`,
        "Delete Student",
        () => {
            students = students.filter((item) => item.id !== student.id);
            saveStudentsToStorage();
            refreshDashboard();
            showToast(`Student "${student.name}" (${student.studentId}) deleted.`, "info");
        }
    );
};

const requestClearAllStudents = () => {
    if (students.length === 0) return;

    openConfirmModal(
        "Clear All Student Records",
        `Are you sure you want to remove all ${students.length} student record(s) from localStorage?`,
        "Clear All",
        () => {
            students = [];
            saveStudentsToStorage();
            refreshDashboard();
            showToast("All student records have been cleared.", "info");
        }
    );
};

// Clear search and all dropdown filters
const clearAllFilters = () => {
    searchInput.value = "";
    courseFilter.value = "";
    departmentFilter.value = "";
    yearFilter.value = "";
    renderStudentsTable();
};

// Switch active section view inside the dashboard
const switchSection = (sectionName) => {
    navItems.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.section === sectionName);
    });

    if (sectionName === "dashboard") {
        summarySection.hidden = false;
        recordsSection.hidden = false;
        aboutSection.hidden = true;
    } else if (sectionName === "students") {
        summarySection.hidden = true;
        recordsSection.hidden = false;
        aboutSection.hidden = true;
    } else if (sectionName === "about") {
        summarySection.hidden = true;
        recordsSection.hidden = true;
        aboutSection.hidden = false;
    }

    closeMobileSidebar();
};

// Mobile sidebar drawer helpers
const openMobileSidebar = () => {
    sidebar.classList.add("open");
    sidebarBackdrop.hidden = false;
    menuToggleBtn.setAttribute("aria-expanded", "true");
};

const closeMobileSidebar = () => {
    sidebar.classList.remove("open");
    sidebarBackdrop.hidden = true;
    menuToggleBtn.setAttribute("aria-expanded", "false");
};

// Event Listeners
menuToggleBtn.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) {
        closeMobileSidebar();
    } else {
        openMobileSidebar();
    }
});

sidebarBackdrop.addEventListener("click", closeMobileSidebar);

navItems.forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
});

navAddStudentBtn.addEventListener("click", () => {
    if (!aboutSection.hidden) {
        switchSection("dashboard");
    } else {
        closeMobileSidebar();
    }
    openAddModal();
});

openAddModalBtn.addEventListener("click", openAddModal);
clearAllBtn.addEventListener("click", requestClearAllStudents);
closeToastBtn.addEventListener("click", hideToast);

closeModalBtn.addEventListener("click", closeStudentModal);
cancelFormBtn.addEventListener("click", closeStudentModal);
studentForm.addEventListener("submit", handleStudentFormSubmit);

closeConfirmBtn.addEventListener("click", closeConfirmModal);
cancelConfirmBtn.addEventListener("click", closeConfirmModal);
proceedConfirmBtn.addEventListener("click", () => {
    if (typeof pendingConfirmAction === "function") {
        pendingConfirmAction();
    }
    closeConfirmModal();
});

// Close modals on backdrop click
studentModal.addEventListener("click", (event) => {
    if (event.target === studentModal) closeStudentModal();
});
confirmModal.addEventListener("click", (event) => {
    if (event.target === confirmModal) closeConfirmModal();
});

// Live search & filter listeners
searchInput.addEventListener("input", renderStudentsTable);
courseFilter.addEventListener("change", renderStudentsTable);
departmentFilter.addEventListener("change", renderStudentsTable);
yearFilter.addEventListener("change", renderStudentsTable);
clearFiltersBtn.addEventListener("click", clearAllFilters);

// Initialize Dashboard on page load
document.addEventListener("DOMContentLoaded", () => {
    loadStudentsFromStorage();
    refreshDashboard();
});
