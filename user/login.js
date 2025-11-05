// Login page functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Form submission handler
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Handle login process
    function handleLogin() {
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const rememberMe = rememberMeCheckbox.checked;

        // Validate inputs
        if (!validateForm(email, password)) {
            return;
        }

        // Show loading overlay
        showLoading();

        // Simulate login process (replace with actual authentication)
        setTimeout(() => {
            // For demo purposes, accept any email/password combination
            if (email && password) {
                // Store user session
                const userSession = {
                    email: email,
                    loginTime: new Date().toISOString(),
                    rememberMe: rememberMe
                };

                if (rememberMe) {
                    localStorage.setItem('userSession', JSON.stringify(userSession));
                } else {
                    sessionStorage.setItem('userSession', JSON.stringify(userSession));
                }

                // Redirect to dashboard or landing page
                hideLoading();
                showSuccessMessage();
                
                setTimeout(() => {
                    window.location.href = 'landingPage.html';
                }, 1500);
            } else {
                hideLoading();
                showErrorMessage('Invalid credentials. Please try again.');
            }
        }, 2000);
    }

    // Validate form inputs
    function validateForm(email, password) {
        let isValid = true;

        // Clear previous error states
        clearErrors();

        // Validate email
        if (!email) {
            showFieldError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            showFieldSuccess(emailInput);
        }

        // Validate password
        if (!password) {
            showFieldError(passwordInput, 'Password is required');
            isValid = false;
        } else if (password.length < 6) {
            showFieldError(passwordInput, 'Password must be at least 6 characters');
            isValid = false;
        } else {
            showFieldSuccess(passwordInput);
        }

        return isValid;
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show field error
    function showFieldError(input, message) {
        input.classList.add('error');
        input.classList.remove('success');
        
        // Create or update error message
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

    // Clear all errors
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.classList.remove('show'));
        
        const errorInputs = document.querySelectorAll('.form-input.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
    }

    // Show error message
    function showErrorMessage(message) {
        // Create or update global error message
        let errorElement = document.querySelector('.global-error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'global-error-message';
            errorElement.style.cssText = `
                background: #fee;
                color: #e74c3c;
                padding: 12px 20px;
                border-radius: 8px;
                margin-bottom: 20px;
                border: 1px solid #f5c6cb;
                text-align: center;
                font-size: 0.9rem;
                animation: slideDown 0.3s ease;
            `;
            loginForm.insertBefore(errorElement, loginForm.firstChild);
        }
        errorElement.textContent = message;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (errorElement) {
                errorElement.style.animation = 'slideUp 0.3s ease';
                setTimeout(() => errorElement.remove(), 300);
            }
        }, 5000);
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
        `;
        successElement.innerHTML = '<i class="fas fa-check-circle"></i> Login successful! Redirecting...';
        document.body.appendChild(successElement);
        
        setTimeout(() => {
            successElement.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => successElement.remove(), 300);
        }, 1500);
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
    window.togglePassword = function() {
        const passwordInput = document.getElementById('password');
        const passwordIcon = document.getElementById('passwordIcon');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            passwordIcon.classList.remove('fa-eye');
            passwordIcon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            passwordIcon.classList.remove('fa-eye-slash');
            passwordIcon.classList.add('fa-eye');
        }
    };

    // Social login handlers
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');

    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showLoading();
            setTimeout(() => {
                hideLoading();
                alert('Google login integration would be implemented here');
            }, 1500);
        });
    }

    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            showLoading();
            setTimeout(() => {
                hideLoading();
                alert('Facebook login integration would be implemented here');
            }, 1500);
        });
    }

    // Check for existing session
    function checkExistingSession() {
        const userSession = localStorage.getItem('userSession') || sessionStorage.getItem('userSession');
        if (userSession) {
            try {
                const session = JSON.parse(userSession);
                // Check if session is still valid (not expired)
                const loginTime = new Date(session.loginTime);
                const now = new Date();
                const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
                
                if (hoursDiff < 24) { // Session valid for 24 hours
                    // Auto-redirect to dashboard
                    window.location.href = 'landingPage.html';
                } else {
                    // Clear expired session
                    localStorage.removeItem('userSession');
                    sessionStorage.removeItem('userSession');
                }
            } catch (error) {
                console.error('Error parsing user session:', error);
                localStorage.removeItem('userSession');
                sessionStorage.removeItem('userSession');
            }
        }
    }

    // Initialize
    checkExistingSession();

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-10px); }
        }
        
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


