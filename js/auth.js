// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Password toggle visibility
document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.parentElement.querySelector('input');
        const icon = btn.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.replace('fa-eye-slash', 'fa-eye');
        }
    });
});

// Login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const identifier = document.getElementById('loginIdentifier');
        let valid = true;

        if (!identifier.value.trim()) {
            identifier.closest('.form-group').classList.add('error');
            valid = false;
        } else {
            identifier.closest('.form-group').classList.remove('error');
        }

        if (valid) {
            const role = document.getElementById('loginRole').value;
            const btn = loginForm.querySelector('button[type="submit"]');
            btn.textContent = 'Signing in...';
            btn.disabled = true;

            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                const inputVal = identifier.value.trim().toLowerCase();
                const foundUser = users.find(u => u.username.toLowerCase() === inputVal || u.email === inputVal);
                const displayName = foundUser ? foundUser.username : (role === 'admin' ? 'Admin' : 'User');
                localStorage.setItem('currentUser', JSON.stringify({ username: displayName, role: role }));
                localStorage.setItem('userRole', role);

                loginForm.innerHTML = `
                    <div class="form-success">
                        <i class="fas fa-check-circle"></i>
                        <h3>Welcome back, ${displayName}!</h3>
                        <p>Redirecting to your dashboard...</p>
                    </div>
                `;
                setTimeout(() => {
                    window.location.href = role === 'admin' ? 'admin-dashboard.html' : 'client-dashboard.html';
                }, 1500);
            }, 1200);
        }
    });
}

// Guest login - no account needed
const guestBtn = document.getElementById('guestLoginBtn');
if (guestBtn) {
    guestBtn.addEventListener('click', () => {
        localStorage.setItem('currentUser', JSON.stringify({ username: 'Guest User', role: 'client' }));
        localStorage.setItem('userRole', 'client');
        window.location.href = 'client-dashboard.html';
    });
}

// Register form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const terms = document.getElementById('terms');
        let valid = true;

        if (!username.value.trim() || !/^[A-Za-z]+$/.test(username.value)) {
            username.closest('.form-group').classList.add('error');
            valid = false;
        } else {
            username.closest('.form-group').classList.remove('error');
        }

        if (!email.value || !email.value.endsWith('@gmail.com')) {
            email.closest('.form-group').classList.add('error');
            valid = false;
        } else {
            email.closest('.form-group').classList.remove('error');
        }

        if (!password.value || password.value.length < 8) {
            password.closest('.form-group').classList.add('error');
            valid = false;
        } else {
            password.closest('.form-group').classList.remove('error');
        }

        if (!confirmPassword.value || confirmPassword.value !== password.value) {
            confirmPassword.closest('.form-group').classList.add('error');
            valid = false;
        } else {
            confirmPassword.closest('.form-group').classList.remove('error');
        }

        const termsError = registerForm.querySelector('.terms-error');
        if (!terms.checked) {
            termsError.style.display = 'block';
            valid = false;
        } else {
            termsError.style.display = 'none';
        }

        if (valid) {
            const role = document.getElementById('registerRole').value;
            const btn = registerForm.querySelector('button[type="submit"]');
            btn.textContent = 'Creating account...';
            btn.disabled = true;

            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            users.push({
                username: document.getElementById('username').value.trim(),
                email: document.getElementById('email').value.trim().toLowerCase(),
                password: document.getElementById('password').value,
                role: role
            });
            localStorage.setItem('registeredUsers', JSON.stringify(users));

            setTimeout(() => {
                registerForm.innerHTML = `
                    <div class="form-success">
                        <i class="fas fa-check-circle"></i>
                        <h3>Account Created!</h3>
                        <p>Redirecting to login...</p>
                    </div>
                `;
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }, 1200);
        }
    });
}

// Clear error on input
document.querySelectorAll('.auth-form input').forEach(input => {
    input.addEventListener('input', () => {
        input.closest('.form-group').classList.remove('error');
    });
});

document.querySelectorAll('.auth-form select').forEach(select => {
    select.addEventListener('change', () => {
        select.closest('.form-group').classList.remove('error');
    });
});
