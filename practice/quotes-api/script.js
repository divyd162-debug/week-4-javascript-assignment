// Free public API endpoint (no API key required)
const QUOTE_API_URL = "https://dummyjson.com/quotes/random";

// DOM element references
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const generateBtn = document.getElementById("generateBtn");

// Show or hide the loading state
const setLoadingState = (isLoading) => {
    loadingMessage.hidden = !isLoading;
    generateBtn.disabled = isLoading;
    generateBtn.textContent = isLoading ? "Fetching Quote..." : "Generate New Quote";
};

// Show or clear an error message
const showError = (message) => {
    if (message) {
        errorMessage.textContent = message;
        errorMessage.hidden = false;
    } else {
        errorMessage.textContent = "";
        errorMessage.hidden = true;
    }
};

// Fetch a random quote from DummyJSON API using async/await and try-catch
const fetchRandomQuote = async () => {
    setLoadingState(true);
    showError("");

    try {
        const response = await fetch(QUOTE_API_URL);

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();

        quoteText.textContent = data.quote;
        quoteAuthor.textContent = `— ${data.author}`;
    } catch (error) {
        quoteText.textContent = "Unable to load a quote right now.";
        quoteAuthor.textContent = "";
        showError(`Could not fetch quote: ${error.message}. Please check your internet connection and try again.`);
    } finally {
        setLoadingState(false);
    }
};

// Fetch a new quote when the button is clicked
generateBtn.addEventListener("click", fetchRandomQuote);

// Automatically fetch a quote when the page loads
document.addEventListener("DOMContentLoaded", fetchRandomQuote);
