// your JS code here. If required.
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberMeCheckbox = document.getElementById("checkbox");
    const existingUserBtn = document.getElementById("existing-user-btn");

    // 1. Check if existing session exists on page load
    const existingUser = sessionStorage.getItem("username");
    if (existingUser) {
        existingUserBtn.style.display = "inline-block"; // Button show karein
        existingUserBtn.textContent = `Login as existing user (${existingUser})`; // Optional text update
    }

    // 2. Form Submit logic
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent page reload

        const username = usernameInput.value;
        const isRemembered = rememberMeCheckbox.checked;

        // If "Remember Me" is checked, store username in sessionStorage
        if (isRemembered) {
            sessionStorage.setItem("username", username);
            existingUserBtn.style.display = "inline-block";
            existingUserBtn.textContent = `Login as existing user (${username})`;
        } else {
            // If unchecked, remove existing data
            sessionStorage.removeItem("username");
            existingUserBtn.style.display = "none";
        }

        // Test Case 2: Form Submission Alert (Exact message expected by test)
        alert(`Logged in as ${username}`);
        
        // Form clear kar dein
        form.reset();
    });

    // 3. Existing User Button Click Logic
    existingUserBtn.addEventListener("click", () => {
        const savedUser = sessionStorage.getItem("username");
        if (savedUser) {
            alert(`Logged in as ${savedUser}`);
        }
    });
});