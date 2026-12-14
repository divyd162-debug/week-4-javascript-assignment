// DOM element references
const emailForm = document.getElementById("emailForm");
const emailInput = document.getElementById("emailInput");
const resultBox = document.getElementById("resultBox");
const resultMessage = document.getElementById("resultMessage");

// Beginner-friendly regular expression for basic email format:
// something@domain.extension (no spaces, single @, dot in domain)
const isValidEmailFormat = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
};

// Update the UI with the validation result
const displayValidationResult = (message, statusClass) => {
    resultMessage.textContent = message;
    resultBox.className = "result-box " + statusClass;
};

// Handle form submission / button click
const validateEmailHandler = (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();

    if (emailValue === "") {
        displayValidationResult("Email address is required. Please enter an email.", "required");
        emailInput.focus();
        return;
    }

    if (isValidEmailFormat(emailValue)) {
        displayValidationResult("Valid email address.", "valid");
    } else {
        displayValidationResult("Please enter a valid email address.", "invalid");
    }
};

// Attach event listener
emailForm.addEventListener("submit", validateEmailHandler);
