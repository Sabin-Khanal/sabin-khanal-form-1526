// DECLARING VARIABLES
// Store reference to <input type="button" id="submit-button">
var submitButton = document.getElementById("submit-button");

// Store reference to <input type="text" id="fullname">
var fullnameInput = document.getElementById("fullname");

// Store reference to <input type="text" id="email">
var emailInput = document.getElementById("email");

// Store reference to <textarea id="message">
var messageInput = document.getElementById("message");

// Declare variable that will store regular expression for email
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// READY TO START CODING
// Start with your function here
function validateForm() {

    // START WITH INITIALLY 2 "EMPTY BUCKETS" (DATA/ERRORS)
    // Declare object that will store the form-data
    var data = {};

    // Declare object that will store the errors
    var errors = {};

    // +-----------+
    // | FULL NAME |
    // +-----------+
    // Check if fullname is not empty.
    if (fullnameInput.value !== "") {
        // Pass the collected value to your object "data".
        data.fullname = fullnameInput.value;
    } else {
        // Create a corresponding error-message and add it to your object "errors".
        errors.fn = "Full name is missing";
    }

    // +-------+
    // | EMAIL |
    // +-------+
    // Check if email is not empty.
    if (emailInput.value !== "") {
        // Check if email is valid.
        if (emailRegex.test(emailInput.value)) {
            // Pass the collected value to your object "data".
            data.email = emailInput.value;
        } else {
            // Create a corresponding error-message and add it to your object "errors".
            errors.em = "Email is not valid";
        }
    } else {
        // Create a corresponding error-message and add it to your object "errors".
        errors.em = "Email is missing";
    }

    // +---------+
    // | MESSAGE |
    // +---------+
    // Check if message is not empty.
    if (messageInput.value !== "") {
        // Pass the collected value to your object "data".
        data.message = messageInput.value;
    } else {
        // Create a corresponding error-message and add it to your object "errors".
        errors.msg = "Message name is missing";
    }

    // +-----------------+
    // | FEEDBACK/ERRORS |
    // +-----------------+
    // Check if there is anything in object errors
    if (Object.keys(errors).length > 0) {
        // If so: Print it in JavaScript console.
        console.error("ERRORS", errors);
    } else {
        // Print the data in JavaScript console.
        console.log("COLLECTED DATA", data);
        // Clear text-fields
        fullnameInput.value = "";
        emailInput.value = "";
        messageInput.value = "";
    }

}

// Register your form to "click" event.
submitButton.addEventListener("click", validateForm);
