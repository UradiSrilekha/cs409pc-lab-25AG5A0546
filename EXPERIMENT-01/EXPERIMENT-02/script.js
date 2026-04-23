function validateForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    // 1. Empty fields
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("All fields are required");
        return;
    }

    // 2. Invalid email format
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Invalid Email Format");
        return;
    }

    // 3. Password length < 6
    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    // 4. Password mismatch
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    // 5. Success
    alert("Registration Successful");
}