
 // Реєстрація

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const message = document.getElementById("register-message");

        if (password !== confirmPassword) {
            message.textContent = "Паролі не збігаються!";
            message.classList.add("error");
            return;
        }

        message.classList.remove("error");
        message.textContent =
            "Демонстраційна перевірка успішна. Для створення акаунту потрібен сервер.";
    });
}

// Авторизація

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const message = document.getElementById("login-message");

        message.textContent =
            "Це демонстраційна форма. Авторизація буде доступна після підключення сервера.";
    });
}

// Контактна форма

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const message = document.getElementById("contact-message");

        message.textContent =
            "Форму заповнено. Для надсилання повідомлень потрібно підключити сервер.";
    });
}

// Адаптивне бургер-меню на всіх сторінках

document.querySelectorAll('.nav-toggle').forEach((button) => {
    const menu = document.getElementById(button.getAttribute('aria-controls'));

    if (!menu) return;

    const closeMenu = () => {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Відкрити меню');
        menu.classList.remove('is-open');
    };

    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';

        button.setAttribute('aria-expanded', String(!isOpen));
        button.setAttribute('aria-label', isOpen ? 'Відкрити меню' : 'Закрити меню');
        menu.classList.toggle('is-open', !isOpen);
    });

    menu.querySelectorAll('a').forEach((link) =>
        link.addEventListener('click', closeMenu)
    );

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' &&
            button.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            button.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 850) closeMenu();
    });
});

// Перевірка збігу паролів

const confirmation = document.getElementById('confirm-password');

if (confirmation) {
    const password = document.getElementById('password');

    const validateMatch = () => {
        confirmation.setCustomValidity(
            confirmation.value && confirmation.value !== password.value
                ? 'Паролі не збігаються'
                : ''
        );

        const msg = document.getElementById('register-message');

        if (msg && confirmation.validationMessage) {
            msg.textContent = confirmation.validationMessage;
            msg.classList.add('error');
        } else if (msg && msg.classList.contains('error')) {
            msg.textContent = '';
            msg.classList.remove('error');
        }
    };

    confirmation.addEventListener('input', validateMatch);
    password.addEventListener('input', validateMatch);
}

function isLoggedIn() {
    return localStorage.getItem("nschool_logged_in") === "true";
}

function demoLogin() {
    localStorage.setItem("nschool_logged_in", "true");
    window.location.href = "profile.html";
}

function logout() {
    localStorage.removeItem("nschool_logged_in");
    window.location.href = "index.html";
}

function updateNavigation() {
    const loggedIn = isLoggedIn();

    document.querySelectorAll(".auth-only").forEach(element => {
        element.hidden = !loggedIn;
    });

    document.querySelectorAll(".guest-only").forEach(element => {
        element.hidden = loggedIn;
    });
}

document.addEventListener("DOMContentLoaded", updateNavigation);

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (loginForm.reportValidity()) {
                demoLogin();
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (registerForm.reportValidity()) {
                demoLogin();
            }
        });
    }
});