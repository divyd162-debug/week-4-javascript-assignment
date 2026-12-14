// Original array defined using const
const numbers = [12, 45, 67, 89, 23, 56, 90, 34, 50, 75];

// DOM element references
const originalArrayDisplay = document.getElementById("originalArrayDisplay");
const originalChips = document.getElementById("originalChips");
const filteredArrayDisplay = document.getElementById("filteredArrayDisplay");
const filteredChips = document.getElementById("filteredChips");
const filterBtn = document.getElementById("filterBtn");

// Helper function to render number badges inside a container
const renderNumberChips = (container, values, isFiltered) => {
    container.innerHTML = "";
    values.forEach((num) => {
        const chip = document.createElement("span");
        chip.className = isFiltered ? "chip filtered" : "chip";
        chip.textContent = num;
        container.appendChild(chip);
    });
};

// Display the original array on page load
const displayOriginalArray = () => {
    originalArrayDisplay.textContent = `[${numbers.join(", ")}]`;
    renderNumberChips(originalChips, numbers, false);
};

// Filter numbers strictly greater than 50 using an arrow function
const filterGreaterThanFifty = () => {
    const filteredNumbers = numbers.filter((num) => num > 50);

    filteredArrayDisplay.classList.remove("placeholder");
    filteredArrayDisplay.textContent = `[${filteredNumbers.join(", ")}]`;
    renderNumberChips(filteredChips, filteredNumbers, true);
};

// Event listeners
filterBtn.addEventListener("click", filterGreaterThanFifty);
document.addEventListener("DOMContentLoaded", displayOriginalArray);
