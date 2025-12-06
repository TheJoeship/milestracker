//constants
const form = document.getElementById("enrollform");
const arrivalField = document.getElementById("arrival");
const passengerField = document.getElementById("passengers");
const passengerError = document.getElementById("passenger-error");
const emailField = document.getElementById("email");
const emailError = document.getElementById("email-error");
const phoneField = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");

// Was looking for a way to validate email in the simplest manner, found this function here:
// https://www.geeksforgeeks.org/javascript/javascript-program-to-validate-an-email-address/
function valid(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

//Same case as phone number, wanted an easy way to validate:
//https://www.geeksforgeeks.org/javascript/how-to-validate-phone-numbers-using-javascript/
function isValidPhoneNumber(phone) {
    const regex = /^\d{3}-\d{3}-\d{4}$/;
    return regex.test(phone);
}


//Clicking one way -> Arrival date unavailable
function oneway() {
    arrivalField.setAttribute('disabled', 'disabled');
}

//Clicking roundtrip -> Arrival date available
function roundtrip() {
    arrivalField.removeAttribute('disabled');
}

//Most airlines cap # of tickets you can buy in one go at nine so we will too
passengerField.addEventListener('input', function (event) {
    let input = passengerField.value;
    if (input < 0 || input > 9){
        passengerError.textContent = "Error: Passenger field cannot exceed 9";
        passengerError.style.display = "block";
        passengerField.classList.add("invalid");
    } else {
        passengerError.textContent = "";
        passengerError.style.display = "none";
        passengerField.classList.remove("invalid");
    }
});

//Validate email ----> Source at top of file
emailField.addEventListener('input', function (event) {
    let input = emailField.value;
    if (!valid(input)){
        emailError.textContent = "Please enter a valid email address";
        emailError.style.display = "block";
        emailField.classList.add("invalid");
    } else {
        emailError.textContent = "";
        emailError.style.display = "none";
        emailField.classList.remove("invalid");
    }
})


//Phone number Helper
//deleteContentBackward found at: https://developer.mozilla.org/en-US/docs/Web/API/InputEvent/inputType
//Function source above
phoneField.addEventListener('input', function (event) {
    if (event.inputType === "deleteContentBackward") return;
    let number = phoneField.value;
    if (number.length === 3 || number.length === 7){
        phoneField.value += '-';
    }
    if (!isValidPhoneNumber((number))){
        phoneError.textContent = "Please enter a valid U.S. phone number";
        phoneError.style.display = "block";
        phoneField.classList.add("invalid");
    } else {
        phoneError.textContent = "";
        phoneError.style.display = "none";
        phoneField.classList.remove("invalid");
    }
})






