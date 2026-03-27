// ========== AUTH PARTICLES ==========
const particlesContainer = document.getElementById('authParticles');

if (particlesContainer) {
    const count = window.innerWidth < 768 ? 12 : 20;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('auth-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 3 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particle.style.animationDelay = (Math.random() * 4) + 's';
        particle.style.opacity = Math.random() * 0.4 + 0.15;
        particlesContainer.appendChild(particle);
    }
}

// ========== PASSWORD TOGGLE ==========
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        const icon = btn.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
});

// ========== VALIDATION HELPERS ==========
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    return score;
}

function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
    const group = el.closest('.form-group');
    if (group) {
        const wrapper = group.querySelector('.input-wrapper');
        if (wrapper) {
            wrapper.classList.add('error');
            wrapper.classList.remove('success');
        }
    }
}

function clearError(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = '';
    el.classList.remove('visible');
    const group = el.closest('.form-group');
    if (group) {
        const wrapper = group.querySelector('.input-wrapper');
        if (wrapper) {
            wrapper.classList.remove('error');
        }
    }
}

function setSuccess(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const wrapper = input.closest('.input-wrapper');
    if (wrapper) {
        wrapper.classList.remove('error');
        wrapper.classList.add('success');
    }
}

// ========== SIGNUP PAGE LOGIC ==========
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const streamSelect = document.getElementById('stream');
    const skillLevelSelect = document.getElementById('skillLevel');
    const termsCheckbox = document.getElementById('terms');
    const signupBtn = document.getElementById('signupBtn');
    const passwordStrengthEl = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('strengthText');
    const streamMessage = document.getElementById('streamMessage');
    const streamName = document.getElementById('streamName');

    // Real-time validation: Full Name
    fullNameInput.addEventListener('input', () => {
        const val = fullNameInput.value.trim();
        if (val.length === 0) {
            clearError('fullNameError');
        } else if (val.length < 2) {
            showError('fullNameError', 'Name must be at least 2 characters');
        } else {
            clearError('fullNameError');
            setSuccess('fullName');
        }
    });

    // Real-time validation: Email
    emailInput.addEventListener('input', () => {
        const val = emailInput.value.trim();
        if (val.length === 0) {
            clearError('emailError');
        } else if (!isValidEmail(val)) {
            showError('emailError', 'Please enter a valid email address');
        } else {
            clearError('emailError');
            setSuccess('email');
        }
    });

    // Real-time validation: Password + Strength
    passwordInput.addEventListener('input', () => {
        const val = passwordInput.value;

        if (val.length > 0) {
            passwordStrengthEl.classList.add('visible');
            const strength = getPasswordStrength(val);
            const bars = passwordStrengthEl.querySelectorAll('.strength-bar');
            const levels = ['weak', 'fair', 'good', 'strong'];
            const labels = ['Weak', 'Fair', 'Good', 'Strong'];

            bars.forEach((bar, i) => {
                bar.className = 'strength-bar';
                if (i < strength) {
                    bar.classList.add(levels[Math.min(strength - 1, 3)]);
                }
            });

            const level = strength === 0 ? 0 : Math.min(strength - 1, 3);
            strengthText.textContent = strength === 0 ? '' : labels[level];
            strengthText.className = 'strength-text ' + (strength > 0 ? levels[level] : '');

            if (val.length < 8) {
                showError('passwordError', 'Password must be at least 8 characters');
            } else {
                clearError('passwordError');
                setSuccess('password');
            }
        } else {
            passwordStrengthEl.classList.remove('visible');
            clearError('passwordError');
        }

        // Re-validate confirm password if filled
        if (confirmPasswordInput.value.length > 0) {
            if (confirmPasswordInput.value !== val) {
                showError('confirmPasswordError', 'Passwords do not match');
            } else {
                clearError('confirmPasswordError');
                setSuccess('confirmPassword');
            }
        }
    });

    // Real-time validation: Confirm Password
    confirmPasswordInput.addEventListener('input', () => {
        const val = confirmPasswordInput.value;
        if (val.length === 0) {
            clearError('confirmPasswordError');
        } else if (val !== passwordInput.value) {
            showError('confirmPasswordError', 'Passwords do not match');
        } else {
            clearError('confirmPasswordError');
            setSuccess('confirmPassword');
        }
    });

    // Stream selection → personalization message
    streamSelect.addEventListener('change', () => {
        const val = streamSelect.value;
        if (val) {
            streamName.textContent = val;
            streamMessage.classList.add('visible');
            clearError('streamError');
            setSuccess('stream');
        } else {
            streamMessage.classList.remove('visible');
        }
    });

    // Skill level
    skillLevelSelect.addEventListener('change', () => {
        if (skillLevelSelect.value) {
            clearError('skillLevelError');
            setSuccess('skillLevel');
        }
    });

    // Form submit
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        // Validate all fields
        if (fullNameInput.value.trim().length < 2) {
            showError('fullNameError', 'Please enter your full name');
            valid = false;
        }

        if (!isValidEmail(emailInput.value.trim())) {
            showError('emailError', 'Please enter a valid email address');
            valid = false;
        }

        if (passwordInput.value.length < 8) {
            showError('passwordError', 'Password must be at least 8 characters');
            valid = false;
        }

        if (confirmPasswordInput.value !== passwordInput.value) {
            showError('confirmPasswordError', 'Passwords do not match');
            valid = false;
        }

        if (!streamSelect.value) {
            showError('streamError', 'Please select your stream');
            valid = false;
        }

        if (!skillLevelSelect.value) {
            showError('skillLevelError', 'Please select your skill level');
            valid = false;
        }

        if (!termsCheckbox.checked) {
            showError('termsError', 'You must accept the terms');
            valid = false;
        }

        if (!valid) return;

        // Store user preferences
        const userData = {
            name: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            stream: streamSelect.value,
            skillLevel: skillLevelSelect.value,
            signedUpAt: new Date().toISOString()
        };
        localStorage.setItem('skillforge_user', JSON.stringify(userData));
        localStorage.setItem('skillforge_logged_in', 'true');

        // Show loading state
        signupBtn.classList.add('loading');

        // Simulate API call then redirect
        setTimeout(() => {
            showSuccessOverlay('Account Created!', 'Your AI-powered dashboard is ready. Let\'s start learning!', 'Go to Dashboard');
        }, 2000);
    });

    // Terms checkbox clear error
    termsCheckbox.addEventListener('change', () => {
        if (termsCheckbox.checked) {
            clearError('termsError');
        }
    });
}

// ========== LOGIN PAGE LOGIC ==========
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');
    const loginBtn = document.getElementById('loginBtn');
    const rememberMe = document.getElementById('rememberMe');

    // Autofill email from localStorage
    const savedEmail = localStorage.getItem('skillforge_remember_email');
    if (savedEmail) {
        loginEmailInput.value = savedEmail;
        if (rememberMe) rememberMe.checked = true;
    }

    // Real-time validation: Email
    loginEmailInput.addEventListener('input', () => {
        const val = loginEmailInput.value.trim();
        if (val.length === 0) {
            clearError('loginEmailError');
        } else if (!isValidEmail(val)) {
            showError('loginEmailError', 'Please enter a valid email address');
        } else {
            clearError('loginEmailError');
            setSuccess('loginEmail');
        }
    });

    // Real-time validation: Password
    loginPasswordInput.addEventListener('input', () => {
        const val = loginPasswordInput.value;
        if (val.length === 0) {
            clearError('loginPasswordError');
        } else if (val.length < 1) {
            showError('loginPasswordError', 'Please enter your password');
        } else {
            clearError('loginPasswordError');
            setSuccess('loginPassword');
        }
    });

    // Form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        if (!isValidEmail(loginEmailInput.value.trim())) {
            showError('loginEmailError', 'Please enter a valid email address');
            valid = false;
        }

        if (loginPasswordInput.value.length === 0) {
            showError('loginPasswordError', 'Please enter your password');
            valid = false;
        }

        if (!valid) return;

        // Remember me
        if (rememberMe && rememberMe.checked) {
            localStorage.setItem('skillforge_remember_email', loginEmailInput.value.trim());
        } else {
            localStorage.removeItem('skillforge_remember_email');
        }

        // Store login session
        localStorage.setItem('skillforge_logged_in', 'true');

        // Show loading state
        loginBtn.classList.add('loading');

        // Simulate API call then redirect
        setTimeout(() => {
            showSuccessOverlay('Welcome Back!', 'Redirecting you to your dashboard...', 'Go to Dashboard');
        }, 1800);
    });

}

// ========== GOOGLE BUTTON HANDLERS ==========
const googleSignupBtn = document.getElementById('googleSignupBtn');
const googleLoginBtn = document.getElementById('googleLoginBtn');

if (googleSignupBtn) {
    googleSignupBtn.addEventListener('click', () => {
        localStorage.setItem('skillforge_logged_in', 'true');
        localStorage.setItem('skillforge_user', JSON.stringify({
            name: 'Google User',
            email: 'user@gmail.com',
            stream: '',
            skillLevel: '',
            signedUpAt: new Date().toISOString()
        }));
        showSuccessOverlay('Account Created!', 'Signed up with Google successfully.', 'Go to Dashboard');
    });
}

if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', () => {
        localStorage.setItem('skillforge_logged_in', 'true');
        showSuccessOverlay('Welcome Back!', 'Logged in with Google successfully.', 'Go to Dashboard');
    });
}

// ========== SUCCESS OVERLAY ==========
function showSuccessOverlay(title, message, btnText) {
    const overlay = document.createElement('div');
    overlay.className = 'auth-success-overlay';
    overlay.innerHTML = `
        <div class="auth-success-card">
            <div class="auth-success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>${title}</h3>
            <p>${message}</p>
            <button class="btn-auth-primary" onclick="window.location.href='dashboard.html'">
                ${btnText}
            </button>
        </div>
    `;
    document.body.appendChild(overlay);
}

// ========== INPUT FOCUS GLOW (micro-interaction) ==========
document.querySelectorAll('.input-wrapper input, .input-wrapper select').forEach(input => {
    input.addEventListener('focus', () => {
        input.closest('.input-wrapper').style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});