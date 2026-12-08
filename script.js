// your js code here. If required.
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberMeCheckbox = document.getElementById("checkbox");
    const messageDisplay = document.getElementById("message");

    // 1. Check if existing session exists on page load
    const existingUser = sessionStorage.getItem("username");
    if (existingUser) {
        messageDisplay.textContent = `Logged in as ${existingUser}`;
    }

    // 2. Form Submit logic
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent page reload

        const username = usernameInput.value;
        const password = passwordInput.value;
        const isRemembered = rememberMeCheckbox.checked;

        // If "Remember Me" is checked, store username in sessionStorage
        if (isRemembered) {
            sessionStorage.setItem("username", username);
        } else {
            // If unchecked, remove existing data
            sessionStorage.removeItem("username");
        }

        // Show success message
        messageDisplay.textContent = `Logged in as ${username}`;

        // Optional: Clear the form after submission
        form.reset();
    });
});