// your JS code here. If required.
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const rememberMeCheckbox = document.getElementById("checkbox");
    const existingUserBtn = document.getElementById("existing-user-btn");

    // 1. Check if existing user exists in localStorage on page load
    const existingUser = localStorage.getItem("username");
    if (existingUser) {
        existingUserBtn.style.display = "inline-block";
        existingUserBtn.textContent = `Login as existing user (${existingUser})`;
    }

    // 2. Form Submit logic
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent page reload

        const username = usernameInput.value;
        const isRemembered = rememberMeCheckbox.checked;

        // If "Remember Me" is checked, store username in localStorage
        if (isRemembered) {
            localStorage.setItem("username", username);
            existingUserBtn.style.display = "inline-block";
            existingUserBtn.textContent = `Login as existing user (${username})`;
        } else {
            // If unchecked, remove existing data
            localStorage.removeItem("username");
            existingUserBtn.style.display = "none";
        }

        // Show alert with dynamic username
        alert(`Logged in as ${username}`);
        
        // Form clear
        form.reset();
    });

    // 3. Existing User Button Click Logic
    existingUserBtn.addEventListener("click", () => {
        const savedUser = localStorage.getItem("username");
        if (savedUser) {
            alert(`Logged in as ${savedUser}`);
        }
    });
});