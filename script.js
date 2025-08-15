document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset previous error messages
    resetErrors();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isDobValid = validateDob();
    const isPhoneValid = validatePhone();
    
    // If all validations pass
    if (isNameValid && isEmailValid && isPasswordValid && isDobValid && isPhoneValid) {
        alert('Form submitted successfully!');
        // Here you would typically send the data to the server
        // this.submit();
    }
});

function resetErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.textContent = '');
    
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('invalid', 'valid');
    });
}

function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    const nameValue = nameInput.value.trim();
    
    if (nameValue === '') {
        nameInput.classList.add('invalid');
        nameError.textContent = 'Name is required';
        return false;
    }
    
    if (!/^[a-zA-Z ]{2,30}$/.test(nameValue)) {
        nameInput.classList.add('invalid');
        nameError.textContent = 'Name should be 2-30 letters only';
        return false;
    }
    
    nameInput.classList.add('valid');
    return true;
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailValue = emailInput.value.trim();
    
    if (emailValue === '') {
        emailInput.classList.add('invalid');
        emailError.textContent = 'Email is required';
        return false;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        emailInput.classList.add('invalid');
        emailError.textContent = 'Please enter a valid email';
        return false;
    }
    
    emailInput.classList.add('valid');
    return true;
}

function validatePassword() {
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    const passwordValue = passwordInput.value;
    
    if (passwordValue === '') {
        passwordInput.classList.add('invalid');
        passwordError.textContent = 'Password is required';
        updatePasswordStrength(0);
        return false;
    }
    
    if (passwordValue.length < 8) {
        passwordInput.classList.add('invalid');
        passwordError.textContent = 'Password must be at least 8 characters';
        updatePasswordStrength(1);
        return false;
    }
    
    // Check password strength
    const strength = checkPasswordStrength(passwordValue);
    updatePasswordStrength(strength);
    
    if (strength < 3) {
        passwordInput.classList.add('invalid');
        passwordError.textContent = 'Password is too weak';
        return false;
    }
    
    passwordInput.classList.add('valid');
    return true;
}

function checkPasswordStrength(password) {
    let strength = 0;
    
    // Length >= 8
    if (password.length >= 8) strength++;
    
    // Contains lowercase
    if (/[a-z]/.test(password)) strength++;
    
    // Contains uppercase
    if (/[A-Z]/.test(password)) strength++;
    
    // Contains number
    if (/[0-9]/.test(password)) strength++;
    
    // Contains special char
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    return strength;
}

function updatePasswordStrength(strength) {
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    strengthBar.className = 'strength-bar';
    
    if (strength <= 1) {
        strengthBar.classList.add('strength-weak');
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#f72585';
    } else if (strength === 2) {
        strengthBar.classList.add('strength-medium');
        strengthText.textContent = 'Medium';
        strengthText.style.color = '#f8961e';
    } else if (strength === 3) {
        strengthBar.classList.add('strength-strong');
        strengthText.textContent = 'Strong';
        strengthText.style.color = '#90be6d';
    } else {
        strengthBar.classList.add('strength-very-strong');
        strengthText.textContent = 'Very Strong';
        strengthText.style.color = '#43aa8b';
    }
}

function validateDob() {
    const dobInput = document.getElementById('dob');
    const dobError = document.getElementById('dobError');
    const dobValue = dobInput.value;
    
    if (dobValue === '') {
        dobInput.classList.add('invalid');
        dobError.textContent = 'Date of birth is required';
        return false;
    }
    
    const dobDate = new Date(dobValue);
    const today = new Date();
    const minAgeDate = new Date();
    minAgeDate.setFullYear(today.getFullYear() - 13);
    
    if (dobDate > minAgeDate) {
        dobInput.classList.add('invalid');
        dobError.textContent = 'You must be at least 13 years old';
        return false;
    }
    
    dobInput.classList.add('valid');
    return true;
}

function validatePhone() {
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phoneValue = phoneInput.value.trim();
    
    if (phoneValue === '') {
        phoneInput.classList.add('invalid');
        phoneError.textContent = 'Phone number is required';
        return false;
    }
    
    if (!/^[\d\s\-()+]{10,15}$/.test(phoneValue)) {
        phoneInput.classList.add('invalid');
        phoneError.textContent = 'Please enter a valid phone number';
        return false;
    }
    
    // Remove all non-digit characters
    const digitsOnly = phoneValue.replace(/\D/g, '');
    
    if (digitsOnly.length < 10) {
        phoneInput.classList.add('invalid');
        phoneError.textContent = 'Phone number must be at least 10 digits';
        return false;
    }
    
    phoneInput.classList.add('valid');
    return true;
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Real-time validation as user types
document.getElementById('name').addEventListener('input', validateName);
document.getElementById('email').addEventListener('input', validateEmail);
document.getElementById('password').addEventListener('input', validatePassword);
document.getElementById('dob').addEventListener('change', validateDob);
document.getElementById('phone').addEventListener('input', validatePhone);