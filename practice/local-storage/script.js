// Key used to store the user's name in browser localStorage
const STORAGE_KEY = "week4_userName";

// DOM element references
const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const clearBtn = document.getElementById("clearBtn");
const savedNameDisplay = document.getElementById("savedNameDisplay");
const feedbackMessage = document.getElementById("feedbackMessage");

// Display helper for temporary feedback messages
const showFeedback = (message, type) => {
    feedbackMessage.textContent = message;
    feedbackMessage.className = "feedback " + type;
};

// Read the stored name from localStorage and update the display area
const loadSavedName = () => {
    const storedName = localStorage.getItem(STORAGE_KEY);

    if (storedName && storedName.trim() !== "") {
        savedNameDisplay.textContent = `Welcome, ${storedName}!`;
        nameInput.value = storedName;
    } else {
        savedNameDisplay.textContent = "No name has been saved yet.";
    }
};

// Handle saving a valid name to localStorage
const handleSaveName = (event) => {
    event.preventDefault();

    const enteredName = nameInput.value.trim();

    if (enteredName === "") {
        showFeedback("Please enter a valid name before saving.", "error");
        nameInput.focus();
        return;
    }

    localStorage.setItem(STORAGE_KEY, enteredName);
    savedNameDisplay.textContent = `Welcome, ${enteredName}!`;
    showFeedback("Your name has been saved to localStorage.", "success");
};

// Handle clearing the saved name from localStorage
const handleClearName = () => {
    const existingName = localStorage.getItem(STORAGE_KEY);

    localStorage.removeItem(STORAGE_KEY);
    nameInput.value = "";
    savedNameDisplay.textContent = "No name has been saved yet.";

    if (existingName) {
        showFeedback("Saved name cleared from localStorage.", "info");
    } else {
        showFeedback("There is no saved name to clear.", "info");
    }
};

// Attach event listeners
nameForm.addEventListener("submit", handleSaveName);
clearBtn.addEventListener("click", handleClearName);

// Automatically display saved name when the page loads
document.addEventListener("DOMContentLoaded", loadSavedName);
