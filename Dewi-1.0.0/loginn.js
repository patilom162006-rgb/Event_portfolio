// DOM Elements
const loginForm = document.getElementById('loginForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const loginBtn = document.querySelector('.login-btn');
const successMessage = document.getElementById('successMessage');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Validation patterns
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const namePattern = /^[a-zA-Z\s]{2,50}$/; // Only letters and spaces, 2-50 characters

// Validation functions
function validateName(name) {
    // Check if name is empty
    if (!name.trim()) {
        return {
            isValid: false,
            message: 'Name is required'
        };
    }

    // Check name length
    if (name.trim().length < 2) {
        return {
            isValid: false,
            message: 'Name must be at least 2 characters long'
        };
    }

    // Check if name contains only letters and spaces
    if (!namePattern.test(name.trim())) {
        return {
            isValid: false,
            message: 'Name should contain only letters and spaces'
        };
    }

    // Check if name is too long
    if (name.trim().length > 50) {
        return {
            isValid: false,
            message: 'Name must be less than 50 characters'
        };
    }

    return {
        isValid: true,
        message: ''
    };
}

function validateEmail(email) {
    // Check if email is empty
    if (!email.trim()) {
        return {
            isValid: false,
            message: 'Email is required'
        };
    }

    // Check email format using regex
    if (!emailPattern.test(email.trim())) {
        return {
            isValid: false,
            message: 'Please enter a valid email address'
        };
    }

    // Additional email validation checks
    const emailLower = email.toLowerCase().trim();

    // Check for common typos in popular domains
    const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    const emailDomain = emailLower.split('@')[1];

    // Suggest corrections for common typos
    const suggestions = {
        'gmail.co': 'gmail.com',
        'yahoo.co': 'yahoo.com',
        'gmial.com': 'gmail.com',
        'hotmial.com': 'hotmail.com'
    };

    if (suggestions[emailDomain]) {
        return {
            isValid: false,
            message: `Did you mean ${email.split('@')[0]}@${suggestions[emailDomain]}?`
        };
    }

    return {
        isValid: true,
        message: ''
    };
}

function validatePassword(password) {
    // Check if password is empty
    if (!password) {
        return {
            isValid: false,
            message: 'Password is required'
        };
    }

    // Check password length
    if (password.length < 6) {
        return {
            isValid: false,
            message: 'Password must be at least 6 characters long'
        };
    }

    return {
        isValid: true,
        message: ''
    };
}

// UI Helper functions
function showError(inputElement, errorElement, message) {
    inputElement.classList.remove('valid');
    inputElement.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function showSuccess(inputElement, errorElement) {
    inputElement.classList.remove('invalid');
    inputElement.classList.add('valid');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

function clearValidation(inputElement, errorElement) {
    inputElement.classList.remove('valid', 'invalid');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Real-time validation event listeners
nameInput.addEventListener('input', function() {
    const validation = validateName(this.value);

    if (this.value.trim() === '') {
        clearValidation(this, nameError);
    } else if (validation.isValid) {
        showSuccess(this, nameError);
    } else {
        showError(this, nameError, validation.message);
    }
});

nameInput.addEventListener('blur', function() {
    const validation = validateName(this.value);

    if (!validation.isValid) {
        showError(this, nameError, validation.message);
    }
});

emailInput.addEventListener('input', function() {
    const validation = validateEmail(this.value);

    if (this.value.trim() === '') {
        clearValidation(this, emailError);
    } else if (validation.isValid) {
        showSuccess(this, emailError);
    } else {
        showError(this, emailError, validation.message);
    }
});

emailInput.addEventListener('blur', function() {
    const validation = validateEmail(this.value);

    if (!validation.isValid) {
        showError(this, emailError, validation.message);
    }
});

passwordInput.addEventListener('input', function() {
    const validation = validatePassword(this.value);

    if (this.value === '') {
        clearValidation(this, passwordError);
    } else if (validation.isValid) {
        showSuccess(this, passwordError);
    } else {
        showError(this, passwordError, validation.message);
    }
});

passwordInput.addEventListener('blur', function() {
    const validation = validatePassword(this.value);

    if (!validation.isValid) {
        showError(this, passwordError, validation.message);
    }
});

// Toggle password visibility
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle icon
    if (type === 'text') {
        this.classList.remove('fa-eye');
        this.classList.add('fa-eye-slash');
    } else {
        this.classList.remove('fa-eye-slash');
        this.classList.add('fa-eye');
    }
});

// Form submission handler
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    // Get form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Validate all fields
    const nameValidation = validateName(name);
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    let isFormValid = true;

    // Show validation results
    if (!nameValidation.isValid) {
        showError(nameInput, nameError, nameValidation.message);
        isFormValid = false;
    } else {
        showSuccess(nameInput, nameError);
    }

    if (!emailValidation.isValid) {
        showError(emailInput, emailError, emailValidation.message);
        isFormValid = false;
    } else {
        showSuccess(emailInput, emailError);
    }

    if (!passwordValidation.isValid) {
        showError(passwordInput, passwordError, passwordValidation.message);
        isFormValid = false;
    } else {
        showSuccess(passwordInput, passwordError);
    }

    // If form is valid, proceed with login
    if (isFormValid) {
        performLogin(name, email, password);
    } else {
        // Shake the form to indicate errors
        loginForm.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            loginForm.style.animation = '';
        }, 500);
    }
});

// Simulate login process
function performLogin(name, email, password) {
    // Show loading state
    const btnText = loginBtn.querySelector('.btn-text');
    const loadingSpinner = loginBtn.querySelector('.loading-spinner');

    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    btnText.textContent = 'Logging in...';
    loadingSpinner.style.display = 'inline-block';

    // Simulate API call delay
    setTimeout(() => {
        // Hide loading state
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
        btnText.textContent = 'Login';
        loadingSpinner.style.display = 'none';

        // Show success message
        successMessage.style.display = 'block';

        // Log the successful login data (for demo purposes)
        console.log('Login successful!');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Password length:', password.length);

        // In a real application, you would send this data to your server
        // and handle the response accordingly

        // Simulate redirect after 2 seconds
        setTimeout(() => {
            alert(`Welcome ${name}! Login successful.\n\nIn a real application, you would be redirected to the dashboard.`);

            // Reset form
            resetForm();
        }, 2000);

    }, 1500); // Simulate 1.5 second API call
}

// Reset form function
function resetForm() {
    loginForm.reset();
    clearValidation(nameInput, nameError);
    clearValidation(emailInput, emailError);
    clearValidation(passwordInput, passwordError);
    successMessage.style.display = 'none';
}

// Additional utility functions
function formatName(name) {
    // Capitalize first letter of each word
    return name.trim().toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
}

// Auto-format name as user types
nameInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        this.value = formatName(this.value);
    }
});

// Email auto-lowercase
emailInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        this.value = this.value.toLowerCase().trim();
    }
});

// Prevent form submission on Enter key in individual inputs (except submit button)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();

        // Focus next input or submit if on last input
        const inputs = Array.from(loginForm.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]'));
        const currentIndex = inputs.indexOf(e.target);

        if (currentIndex < inputs.length - 1) {
            inputs[currentIndex + 1].focus();
        } else {
            loginForm.dispatchEvent(new Event('submit'));
        }
    }
});

// Clear error messages when user starts typing
nameInput.addEventListener('focus', function() {
    if (this.classList.contains('invalid')) {
        clearValidation(this, nameError);
    }
});

emailInput.addEventListener('focus', function() {
    if (this.classList.contains('invalid')) {
        clearValidation(this, emailError);
    }
});

passwordInput.addEventListener('focus', function() {
    if (this.classList.contains('invalid')) {
        clearValidation(this, passwordError);
    }
});

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    console.log('Login form initialized successfully!');
    console.log('Validation features:');
    console.log('- Name validation (2-50 characters, letters and spaces only)');
    console.log('- Email validation with regex pattern and typo detection');
    console.log('- Password validation (minimum 6 characters)');
    console.log('- Real-time validation feedback');
    console.log('- Form submission with loading state');

    // Focus on first input
    nameInput.focus();
});