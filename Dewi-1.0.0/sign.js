// DOM Elements
const signupForm = document.getElementById('signupForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const dateOfBirthInput = document.getElementById('dateOfBirth');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');
const signupBtn = document.querySelector('.signup-btn');
const successMessage = document.getElementById('successMessage');

// Toggle password buttons
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

// Error message elements
const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const dateOfBirthError = document.getElementById('dateOfBirthError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const genderError = document.getElementById('genderError');
const termsError = document.getElementById('termsError');

// Password strength elements
const strengthMeterFill = document.getElementById('strengthMeterFill');
const strengthText = document.getElementById('strengthText');

// Validation patterns
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const namePattern = /^[a-zA-Z\s]{2,50}$/;
const phonePattern = /^[6-9][0-9]{9}$/; // Indian mobile number pattern
const passwordPattern = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;

// Validation functions (same as provided, not repeated here for brevity; please retain all from your second code)

// Password strength checker (same as your second code)

// UI Helper functions (same as your second code)

// Update password strength on input (same as your second code)

// Real-time validation feedback events (same as your second code)

// Toggle password visibility (your logic combined)
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    this.classList.toggle("fa-eye-slash");
    if (type === 'text') {
        this.classList.remove('fa-eye');
        this.classList.add('fa-eye-slash');
    } else {
        this.classList.remove('fa-eye-slash');
        this.classList.add('fa-eye');
    }
});

toggleConfirmPassword.addEventListener('click', function() {
    const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmPasswordInput.setAttribute('type', type);

    this.classList.toggle("fa-eye-slash");
    if (type === 'text') {
        this.classList.remove('fa-eye');
        this.classList.add('fa-eye-slash');
    } else {
        this.classList.remove('fa-eye-slash');
        this.classList.add('fa-eye');
    }
});

// Form submission handler (main logic retained from your second code)
signupForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const dateOfBirth = dateOfBirthInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Validate all fields
    const fullNameValidation = validateFullName(fullName);
    const emailValidation = validateEmail(email);
    const phoneValidation = validatePhone(phone);
    const dateOfBirthValidation = validateDateOfBirth(dateOfBirth);
    const passwordValidation = validatePassword(password);
    const confirmPasswordValidation = validateConfirmPassword(password, confirmPassword);
    const genderValidation = validateGender();
    const termsValidation = validateTerms();

    let isFormValid = true;

    // Show validation results (same as your second code)
    if (!fullNameValidation.isValid) {
        showError(fullNameInput, fullNameError, fullNameValidation.message);
        isFormValid = false;
    } else {
        showSuccess(fullNameInput, fullNameError);
    }
    if (!emailValidation.isValid) {
        showError(emailInput, emailError, emailValidation.message);
        isFormValid = false;
    } else {
        showSuccess(emailInput, emailError);
    }
    if (!phoneValidation.isValid) {
        showError(phoneInput, phoneError, phoneValidation.message);
        isFormValid = false;
    } else {
        showSuccess(phoneInput, phoneError);
    }
    if (!dateOfBirthValidation.isValid) {
        showError(dateOfBirthInput, dateOfBirthError, dateOfBirthValidation.message);
        isFormValid = false;
    } else {
        showSuccess(dateOfBirthInput, dateOfBirthError);
    }
    if (!passwordValidation.isValid) {
        showError(passwordInput, passwordError, passwordValidation.message);
        isFormValid = false;
    } else {
        showSuccess(passwordInput, passwordError);
    }
    if (!confirmPasswordValidation.isValid) {
        showError(confirmPasswordInput, confirmPasswordError, confirmPasswordValidation.message);
        isFormValid = false;
    } else {
        showSuccess(confirmPasswordInput, confirmPasswordError);
    }
    if (!genderValidation.isValid) {
        showError(null, genderError, genderValidation.message);
        isFormValid = false;
    } else {
        genderError.classList.remove('show');
    }
    if (!termsValidation.isValid) {
        showError(null, termsError, termsValidation.message);
        isFormValid = false;
    } else {
        termsError.classList.remove('show');
    }

    if (isFormValid) {
        // Save email and password to localStorage (from your first code)
        localStorage.setItem('registeredEmail', email);
        localStorage.setItem('registeredPassword', password);

        performSignup();  // Call your full UI/UX signup simulation
    } else {
        // Shake form to indicate errors
        signupForm.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            signupForm.style.animation = '';
        }, 500);
    }
});

// Simulate signup process (same as your second code, except does not duplicate saving to localStorage)

// Reset form function, auto-format functions, auto-format on blur, DOMContentLoaded init, and Enter key prevention 
// (retain all as in your second code)