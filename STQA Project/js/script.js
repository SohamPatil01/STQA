// COVID-19 Information Portal - JavaScript Validation and Interactivity

// Regular Expression Patterns
const patterns = {
    username: /^[a-zA-Z0-9_]{3,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    fullName: /^[a-zA-Z\s]{2,50}$/,
    phone: /^(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/,
    comment: /^.{10,500}$/
};

// Validation Functions
function validateUsername(username) {
    if (!username) {
        return { valid: false, message: 'Username is required' };
    }
    if (!patterns.username.test(username)) {
        return { valid: false, message: 'Username must be 3-20 characters, alphanumeric and underscores only' };
    }
    return { valid: true, message: '' };
}

function validateEmail(email) {
    if (!email) {
        return { valid: false, message: 'Email is required' };
    }
    if (!patterns.email.test(email)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }
    return { valid: true, message: '' };
}

function validatePassword(password) {
    if (!password) {
        return { valid: false, message: 'Password is required' };
    }
    if (!patterns.password.test(password)) {
        return { valid: false, message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character' };
    }
    return { valid: true, message: '' };
}

function validateFullName(fullName) {
    if (!fullName) {
        return { valid: false, message: 'Full name is required' };
    }
    if (!patterns.fullName.test(fullName)) {
        return { valid: false, message: 'Full name must be 2-50 characters, letters and spaces only' };
    }
    return { valid: true, message: '' };
}

function validatePhone(phone) {
    if (phone && !patterns.phone.test(phone)) {
        return { valid: false, message: 'Please enter a valid phone number' };
    }
    return { valid: true, message: '' };
}

function validateComment(comment) {
    if (!comment) {
        return { valid: false, message: 'Comment is required' };
    }
    if (!patterns.comment.test(comment)) {
        return { valid: false, message: 'Comment must be between 10 and 500 characters' };
    }
    return { valid: true, message: '' };
}

// Display Error Message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Hide Error Message
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Registration Form Validation
if (document.getElementById('registerForm')) {
    const registerForm = document.getElementById('registerForm');
    
    // Real-time validation
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('blur', function() {
            const result = validateUsername(this.value);
            if (result.valid) {
                hideError('usernameError');
            } else {
                showError('usernameError', result.message);
            }
        });
    }

    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const result = validateEmail(this.value);
            if (result.valid) {
                hideError('emailError');
            } else {
                showError('emailError', result.message);
            }
        });
    }

    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            const result = validatePassword(this.value);
            if (result.valid) {
                hideError('passwordError');
            } else {
                showError('passwordError', result.message);
            }
        });
    }

    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('blur', function() {
            const password = document.getElementById('password').value;
            if (this.value !== password) {
                showError('confirmPasswordError', 'Passwords do not match');
            } else {
                hideError('confirmPasswordError');
            }
        });
    }

    const fullNameInput = document.getElementById('fullName');
    if (fullNameInput) {
        fullNameInput.addEventListener('blur', function() {
            const result = validateFullName(this.value);
            if (result.valid) {
                hideError('fullNameError');
            } else {
                showError('fullNameError', result.message);
            }
        });
    }

    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const result = validatePhone(this.value);
            if (result.valid) {
                hideError('phoneError');
            } else {
                showError('phoneError', result.message);
            }
        });
    }

    // Form submission validation
    registerForm.addEventListener('submit', function(e) {
        let isValid = true;

        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;

        // Validate all fields
        if (!validateUsername(username).valid) {
            showError('usernameError', validateUsername(username).message);
            isValid = false;
        }

        if (!validateEmail(email).valid) {
            showError('emailError', validateEmail(email).message);
            isValid = false;
        }

        if (!validatePassword(password).valid) {
            showError('passwordError', validatePassword(password).message);
            isValid = false;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            isValid = false;
        }

        if (!validateFullName(fullName).valid) {
            showError('fullNameError', validateFullName(fullName).message);
            isValid = false;
        }

        if (phone && !validatePhone(phone).valid) {
            showError('phoneError', validatePhone(phone).message);
            isValid = false;
        }

        // Note: Form submission is now handled via AJAX, so we don't prevent default here
        // Validation errors are shown inline
    });
}

// Login Form Validation
if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');
    
    // Note: Form submission is now handled via AJAX in the handler below
    // This validation runs on blur events for real-time feedback
}

// Comment Form Validation
if (document.getElementById('commentForm')) {
    const commentForm = document.getElementById('commentForm');
    
    const commentTextInput = document.getElementById('commentText');
    if (commentTextInput) {
        commentTextInput.addEventListener('input', function() {
            const length = this.value.length;
            if (length > 0 && length < 10) {
                showError('commentTextError', `Minimum 10 characters required (${length}/10)`);
            } else if (length > 500) {
                showError('commentTextError', `Maximum 500 characters allowed (${length}/500)`);
            } else {
                hideError('commentTextError');
            }
        });
    }

    // Note: Form submission is now handled via AJAX in the handler below
    // Real-time validation runs on input/blur events above
}

// Show Success Message
function showSuccess(elementId, message) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.textContent = message;
        successElement.classList.add('show');
        setTimeout(() => {
            successElement.classList.remove('show');
        }, 5000);
    }
}

// Display Alert Message
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// AJAX Form Submission for Registration
if (document.getElementById('registerForm')) {
    const registerForm = document.getElementById('registerForm');
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate before submission
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;
        
        let isValid = true;
        
        if (!validateUsername(username).valid) {
            showError('usernameError', validateUsername(username).message);
            isValid = false;
        }
        if (!validateEmail(email).valid) {
            showError('emailError', validateEmail(email).message);
            isValid = false;
        }
        if (!validatePassword(password).valid) {
            showError('passwordError', validatePassword(password).message);
            isValid = false;
        }
        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            isValid = false;
        }
        if (!validateFullName(fullName).valid) {
            showError('fullNameError', validateFullName(fullName).message);
            isValid = false;
        }
        if (phone && !validatePhone(phone).valid) {
            showError('phoneError', validatePhone(phone).message);
            isValid = false;
        }
        
        if (!isValid) {
            return;
        }
        
        const formData = new FormData(registerForm);
        
        fetch('php/register.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showAlert(data.message, 'success');
                registerForm.reset();
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                showAlert(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showAlert('An error occurred. Please try again.', 'error');
        });
    });
}

// AJAX Form Submission for Login
if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        
        fetch('php/login.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showAlert(data.message, 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showAlert(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showAlert('An error occurred. Please try again.', 'error');
        });
    });
}

// AJAX Form Submission for Comments
if (document.getElementById('commentForm')) {
    const commentForm = document.getElementById('commentForm');
    
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate before submission
        const username = document.getElementById('commentUsername').value;
        const commentText = document.getElementById('commentText').value;
        
        let isValid = true;
        
        if (!username) {
            showError('commentUsernameError', 'Username is required');
            isValid = false;
        }
        
        const commentResult = validateComment(commentText);
        if (!commentResult.valid) {
            showError('commentTextError', commentResult.message);
            isValid = false;
        }
        
        if (!isValid) {
            return;
        }
        
        const formData = new FormData(commentForm);
        
        fetch('php/comments.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showAlert(data.message, 'success');
                commentForm.reset();
                loadComments();
            } else {
                showAlert(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showAlert('An error occurred. Please try again.', 'error');
        });
    });
}

// Load Comments from Server
function loadComments() {
    fetch('php/get_comments.php')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('commentsContainer');
            if (container) {
                if (data.success && data.comments.length > 0) {
                    container.innerHTML = data.comments.map(comment => `
                        <div class="comment">
                            <div class="comment-header">
                                <span class="comment-author">${escapeHtml(comment.username)}</span>
                                <span class="comment-date">${new Date(comment.created_at).toLocaleString()}</span>
                            </div>
                            <div class="comment-text">${escapeHtml(comment.comment_text)}</div>
                        </div>
                    `).join('');
                } else {
                    container.innerHTML = '<p style="text-align: center; color: #666;">No comments yet. Be the first to comment!</p>';
                }
            }
        })
        .catch(error => {
            console.error('Error loading comments:', error);
            const container = document.getElementById('commentsContainer');
            if (container) {
                container.innerHTML = '<p style="text-align: center; color: #e74c3c;">Error loading comments. Please try again later.</p>';
            }
        });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

