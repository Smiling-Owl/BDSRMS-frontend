// Registration page functionality
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    // Form elements
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const barangaySelect = document.getElementById('barangay');
    const addressTextarea = document.getElementById('address');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const agreeTermsCheckbox = document.getElementById('agreeTerms');
    const newsletterCheckbox = document.getElementById('newsletter');

    // Form submission handler
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }

    // Real-time validation
    setupRealTimeValidation();

    // Handle registration process
    function handleRegistration() {
        const formData = collectFormData();
        
        // Validate all inputs
        if (!validateForm(formData)) {
            return;
        }

        // Show loading overlay
        showLoading();

        // Simulate registration process
        setTimeout(() => {
            // Store user data (in real app, this would be sent to server)
            const userData = {
                ...formData,
                id: generateUserId(),
                registeredAt: new Date().toISOString(),
                status: 'active'
            };

            // Store in localStorage for demo purposes
            localStorage.setItem('userData', JSON.stringify(userData));
            
            // Create user session
            const userSession = {
                email: formData.email,
                name: `${formData.firstName} ${formData.lastName}`,
                loginTime: new Date().toISOString(),
                rememberMe: true
            };
            localStorage.setItem('userSession', JSON.stringify(userSession));

            hideLoading();
            showSuccessMessage();
            
            setTimeout(() => {
                window.location.href = 'landingPage.html';
            }, 2000);
        }, 2500);
    }

    // Collect form data
    function collectFormData() {
        return {
            firstName: firstNameInput.value.trim(),
            lastName: lastNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            barangay: barangaySelect.value,
            address: addressTextarea.value.trim(),
            password: passwordInput.value,
            agreeTerms: agreeTermsCheckbox.checked,
            newsletter: newsletterCheckbox.checked
        };
    }

    // Validate form
    function validateForm(data) {
        let isValid = true;
        clearErrors();

        // Validate first name
        if (!data.firstName) {
            showFieldError(firstNameInput, 'First name is required');
            isValid = false;
        } else if (data.firstName.length < 2) {
            showFieldError(firstNameInput, 'First name must be at least 2 characters');
            isValid = false;
        } else {
            showFieldSuccess(firstNameInput);
        }

        // Validate last name
        if (!data.lastName) {
            showFieldError(lastNameInput, 'Last name is required');
            isValid = false;
        } else if (data.lastName.length < 2) {
            showFieldError(lastNameInput, 'Last name must be at least 2 characters');
            isValid = false;
        } else {
            showFieldSuccess(lastNameInput);
        }

        // Validate email
        if (!data.email) {
            showFieldError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(data.email)) {
            showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            showFieldSuccess(emailInput);
        }

        // Validate phone
        if (!data.phone) {
            showFieldError(phoneInput, 'Phone number is required');
            isValid = false;
        } else if (!isValidPhone(data.phone)) {
            showFieldError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        } else {
            showFieldSuccess(phoneInput);
        }

        // Validate barangay
        if (!data.barangay) {
            showFieldError(barangaySelect, 'Please select a barangay');
            isValid = false;
        } else {
            showFieldSuccess(barangaySelect);
        }

        // Validate password
        if (!data.password) {
            showFieldError(passwordInput, 'Password is required');
            isValid = false;
        } else if (data.password.length < 8) {
            showFieldError(passwordInput, 'Password must be at least 8 characters');
            isValid = false;
        } else {
            showFieldSuccess(passwordInput);
        }

        // Validate confirm password
        if (!confirmPasswordInput.value) {
            showFieldError(confirmPasswordInput, 'Please confirm your password');
            isValid = false;
        } else if (confirmPasswordInput.value !== data.password) {
            showFieldError(confirmPasswordInput, 'Passwords do not match');
            isValid = false;
        } else {
            showFieldSuccess(confirmPasswordInput);
        }

        // Validate terms agreement
        if (!data.agreeTerms) {
            showCheckboxError(agreeTermsCheckbox, 'You must agree to the terms and conditions');
            isValid = false;
        }

        return isValid;
    }

    // Setup real-time validation
    function setupRealTimeValidation() {
        // Password strength indicator
        passwordInput.addEventListener('input', function() {
            updatePasswordStrength(this.value);
        });

        // Confirm password validation
        confirmPasswordInput.addEventListener('input', function() {
            if (this.value && passwordInput.value) {
                if (this.value === passwordInput.value) {
                    showFieldSuccess(this);
                } else {
                    showFieldError(this, 'Passwords do not match');
                }
            }
        });

        // Email validation
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                showFieldError(this, 'Please enter a valid email address');
            } else if (this.value) {
                showFieldSuccess(this);
            }
        });

        // Phone validation
        phoneInput.addEventListener('blur', function() {
            if (this.value && !isValidPhone(this.value)) {
                showFieldError(this, 'Please enter a valid phone number');
            } else if (this.value) {
                showFieldSuccess(this);
            }
        });
    }

    // Update password strength indicator
    function updatePasswordStrength(password) {
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');
        
        let strength = 0;
        let strengthLabel = '';

        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        strengthFill.className = 'strength-fill';
        
        if (strength <= 1) {
            strengthFill.classList.add('weak');
            strengthLabel = 'Weak';
        } else if (strength <= 2) {
            strengthFill.classList.add('fair');
            strengthLabel = 'Fair';
        } else if (strength <= 3) {
            strengthFill.classList.add('good');
            strengthLabel = 'Good';
        } else {
            strengthFill.classList.add('strong');
            strengthLabel = 'Strong';
        }

        strengthText.textContent = `Password strength: ${strengthLabel}`;
    }

    // Validation helper functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }

    function generateUserId() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `user_${String(timestamp).slice(-6)}${String(random).padStart(3, '0')}`;
    }

    // Show field error
    function showFieldError(input, message) {
        input.classList.add('error');
        input.classList.remove('success');
        
        let errorElement = input.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            input.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    // Show field success
    function showFieldSuccess(input) {
        input.classList.add('success');
        input.classList.remove('error');
        
        const errorElement = input.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }

    // Show checkbox error
    function showCheckboxError(checkbox, message) {
        const container = checkbox.closest('.checkbox-container');
        let errorElement = container.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            container.appendChild(errorElement);
        }
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    // Clear all errors
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.classList.remove('show'));
        
        const errorInputs = document.querySelectorAll('.form-input.error, .form-select.error, .form-textarea.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
    }

    // Show success message
    function showSuccessMessage() {
        const successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #d4edda;
            color: #155724;
            padding: 15px 20px;
            border-radius: 8px;
            border: 1px solid #c3e6cb;
            z-index: 1001;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
        `;
        successElement.innerHTML = '<i class="fas fa-check-circle"></i> Account created successfully! Redirecting...';
        document.body.appendChild(successElement);
        
        setTimeout(() => {
            successElement.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => successElement.remove(), 300);
        }, 2000);
    }

    // Show loading overlay
    function showLoading() {
        loadingOverlay.classList.add('show');
    }

    // Hide loading overlay
    function hideLoading() {
        loadingOverlay.classList.remove('show');
    }

    // Password toggle functionality
    window.togglePassword = function(inputId) {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(inputId + 'Icon');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    };

    // Social registration handlers
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showLoading();
            setTimeout(() => {
                hideLoading();
                alert('Google registration integration would be implemented here');
            }, 1500);
        });
    }

    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            showLoading();
            setTimeout(() => {
                hideLoading();
                alert('Facebook registration integration would be implemented here');
            }, 1500);
        });
    }

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100px); }
            to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slideOutRight {
            from { opacity: 1; transform: translateX(0); }
            to { opacity: 0; transform: translateX(100px); }
        }
    `;
    document.head.appendChild(style);
});


