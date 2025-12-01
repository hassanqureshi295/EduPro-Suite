document.addEventListener('DOMContentLoaded', function() {

    // ================== Registration ==================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        console.log('Register form found:', registerForm);
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;

            if (!name || !email || !password) {
                alert('Please fill all fields.');
                return;
            }

            let users = JSON.parse(localStorage.getItem('users')) || [];
            console.log('Users in localStorage:', users);

            const userExists = users.some(user => user.email === email);
            if (userExists) {
                alert('Email already registered. Please login.');
                return;
            }

            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));

            alert('Registration successful! Please login.');
            window.location.href = 'login.html';
        });
    }

    // ================== Login ==================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        console.log('Login form found:', loginForm);
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                alert('Please fill all fields.');
                return;
            }

            let users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                console.log('Logged in user:', user);
                window.location.href = 'index.html';
            } else {
                alert('Incorrect email or password!');
            }
        });
    }

    // ================== Dashboard Check & Logout ==================
    if (window.location.pathname.endsWith('index.html')) {
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        console.log('Current loggedInUser:', loggedInUser);

        if (!loggedInUser) {
            window.location.href = 'login.html';
        } else {
            const welcomeText = document.getElementById('welcomeText');
            if (welcomeText) {
                welcomeText.textContent = `Welcome, ${loggedInUser.name}!`;
            }
        }

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                localStorage.removeItem('loggedInUser');
                window.location.href = 'login.html';
            });
        }
    }

});

console.log('Register form:', registerForm);
console.log('Login form:', loginForm);
console.log('Users in localStorage:', users);
console.log('Current loggedInUser:', loggedInUser);
