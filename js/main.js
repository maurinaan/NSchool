document.addEventListener("DOMContentLoaded", function () {

    // 1. Робота з DOM.
    // Зміна стилів карток репетиторів.

    const tutors = document.querySelectorAll(".tutor-card");

    tutors.forEach(tutor => {
        tutor.style.transition = "0.3s";
        tutor.style.borderRadius = "25px";
        tutor.style.borderColor = "var(--cherry)";
    });


    // 2. Додавання нового елемента в main.

    const main = document.querySelector("main");

    if (main) {
        const info = document.createElement("p");

        info.textContent =
            "NSchool — навчайся із задоволенням!";

        info.classList.add("js-info");

        main.append(info);
    }


    // 3. Автоматичне відображення поточної дати.

    const dateElement =
        document.getElementById("current-date");

    if (dateElement) {
        dateElement.textContent =
            "Сьогодні: " +
            new Date().toLocaleDateString("uk-UA");
    }


    // 4. Акордеон «Показати більше».

    let showMore = document.getElementById("show-more");

    let moreInfo = document.querySelector(".more-info");

    const tutorsSection =
        document.querySelector(".tutors-section");

    const isHomePage =
        document.querySelector(".hero") !== null;

    // Створення акордеона на головній сторінці учня.

    if (
        isHomePage &&
        tutorsSection &&
        !showMore &&
        !moreInfo
    ) {
        const buttonContainer =
            document.createElement("div");

        buttonContainer.className =
            "show-more-container";

        showMore = document.createElement("button");

        showMore.id = "show-more";
        showMore.type = "button";

        showMore.className =
            "btn btn-cherry show-more-btn";

        showMore.textContent = "Показати більше";

        buttonContainer.append(showMore);

        moreInfo = document.createElement("div");

        moreInfo.className = "more-info";
        moreInfo.id = "more-info";
        moreInfo.hidden = true;

        const text = document.createElement("p");

        text.textContent =
            "У NSchool можна обрати репетитора, " +
            "зручну мову викладання та формат занять.";

        moreInfo.append(text);

        tutorsSection.append(
            buttonContainer,
            moreInfo
        );
    }

    if (showMore && moreInfo) {

        moreInfo.id = moreInfo.id || "more-info";

        showMore.setAttribute(
            "aria-controls",
            moreInfo.id
        );

        function updateAccordion() {

            showMore.textContent = moreInfo.hidden
                ? "Показати більше"
                : "Показати менше";

            showMore.setAttribute(
                "aria-expanded",
                String(!moreInfo.hidden)
            );
        }

        updateAccordion();

        showMore.addEventListener("click", function () {

            moreInfo.hidden = !moreInfo.hidden;

            updateAccordion();
        });
    }


    // 5. Перемикання світлої та темної тем.

    const themeButton =
        document.getElementById("theme-toggle");

    function updateTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle(
            "dark-theme",
            isDark
        );

        if (themeButton) {

            themeButton.textContent =
                isDark ? "☀" : "☾";

            themeButton.setAttribute(
                "aria-label",
                isDark
                    ? "Увімкнути світлу тему"
                    : "Увімкнути темну тему"
            );

            themeButton.setAttribute(
                "aria-pressed",
                String(isDark)
            );

            themeButton.title = isDark
                ? "Світла тема"
                : "Темна тема";
        }

        // LocalStorage — бонусне завдання.

        try {
            localStorage.setItem("theme", theme);
        } catch (error) {
            console.warn("LocalStorage недоступний.");
        }
    }

    let savedTheme = "light";

    try {
        if (localStorage.getItem("theme") === "dark") {
            savedTheme = "dark";
        }
    } catch (error) {
        console.warn("Не вдалося завантажити тему.");
    }

    updateTheme(savedTheme);

    if (themeButton) {

        themeButton.addEventListener(
            "click",
            function () {

                const newTheme =
                    document.body.classList.contains(
                        "dark-theme"
                    )
                        ? "light"
                        : "dark";

                updateTheme(newTheme);
            }
        );
    }


    // 6. Підсвітка навігації через JavaScript.

    const navLinks =
        document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener(
            "mouseenter",
            function () {

                this.classList.add("js-hover");
            }
        );

        link.addEventListener(
            "mouseleave",
            function () {

                this.classList.remove("js-hover");
            }
        );

        link.addEventListener(
            "focus",
            function () {

                this.classList.add("js-hover");
            }
        );

        link.addEventListener(
            "blur",
            function () {

                this.classList.remove("js-hover");
            }
        );

        // Закриття мобільного меню після вибору сторінки.

        link.addEventListener(
            "click",
            function () {

                const menuToggle =
                    document.getElementById("menu-toggle");

                if (menuToggle) {
                    menuToggle.checked = false;
                }
            }
        );
    });


    // 7. Зміна розміру шрифту клавішами.

    let fontSize = 16;

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.target instanceof Element &&
                event.target.closest(
                    "input, textarea, select, button, [contenteditable]"
                )
            ) {
                return;
            }

            if (
                event.ctrlKey ||
                event.altKey ||
                event.metaKey ||
                event.shiftKey
            ) {
                return;
            }

            if (event.key === "ArrowUp") {

                event.preventDefault();

                fontSize += 1;

            } else if (event.key === "ArrowDown") {

                event.preventDefault();

                fontSize -= 1;

            } else {
                return;
            }

            fontSize = Math.max(
                12,
                Math.min(fontSize, 24)
            );

            document.documentElement.style.fontSize =
                fontSize + "px";
        }
    );


    // 8. Допоміжні функції валідації.

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function getErrorBlock(field) {

        let errorBlock = document.getElementById(
            field.id + "-error"
        );

        if (!errorBlock) {

            errorBlock = document.createElement("span");

            errorBlock.id = field.id + "-error";

            errorBlock.className = "error-message";

            errorBlock.setAttribute(
                "aria-live",
                "polite"
            );

            field.after(errorBlock);
        }

        field.setAttribute(
            "aria-describedby",
            errorBlock.id
        );

        return errorBlock;
    }

    function showError(field, message) {

        const errorBlock = getErrorBlock(field);

        errorBlock.textContent = message;

        field.classList.add("is-invalid");

        field.setAttribute(
            "aria-invalid",
            "true"
        );
    }

    function clearError(field) {

        const errorBlock = getErrorBlock(field);

        errorBlock.textContent = "";

        field.classList.remove("is-invalid");

        field.setAttribute(
            "aria-invalid",
            "false"
        );
    }

    function showStatus(element, text, isError = false) {

        if (!element) {
            return;
        }

        element.textContent = text;

        element.classList.toggle(
            "error",
            isError
        );
    }


    // 9. Контактна форма.

    const contactForm =
        document.getElementById("contact-form");

    if (contactForm) {

        contactForm.noValidate = true;

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const message =
            document.getElementById("message");

        const successMessage =
            document.getElementById("contact-message");

        const fields = [name, email, message];

        function validateContactField(field) {

            clearError(field);

            const value = field.value.trim();

            if (
                field === name &&
                value.length < 3
            ) {

                showError(
                    field,
                    "Ім’я повинно містити мінімум 3 символи."
                );

                return false;
            }

            if (
                field === email &&
                !emailPattern.test(value)
            ) {

                showError(
                    field,
                    "Введіть коректну електронну пошту."
                );

                return false;
            }

            if (
                field === message &&
                value.length < 10
            ) {

                showError(
                    field,
                    "Повідомлення повинно містити мінімум 10 символів."
                );

                return false;
            }

            return true;
        }

        if (fields.every(Boolean)) {

            contactForm.addEventListener(
                "submit",
                function (event) {

                    event.preventDefault();

                    showStatus(successMessage, "");

                    const results = fields.map(
                        validateContactField
                    );

                    const isValid =
                        results.every(Boolean);

                    if (!isValid) {

                        const invalidField =
                            contactForm.querySelector(
                                ".is-invalid"
                            );

                        if (invalidField) {
                            invalidField.focus();
                        }

                        return;
                    }

                    // Зчитування даних із форми.

                    const formData = {
                        name: name.value.trim(),
                        email: email.value.trim(),
                        message: message.value.trim()
                    };

                    // Виведення даних у консоль.

                    console.log(
                        "Контактна форма:",
                        formData
                    );

                    // Очищення форми після успіху.

                    contactForm.reset();

                    fields.forEach(clearError);

                    showStatus(
                        successMessage,
                        "Форма успішно надіслана!"
                    );
                }
            );

            // Перевірка під час виправлення помилки.

            fields.forEach(field => {

                field.addEventListener(
                    "input",
                    function () {

                        showStatus(successMessage, "");

                        if (
                            field.classList.contains(
                                "is-invalid"
                            )
                        ) {
                            validateContactField(field);
                        }
                    }
                );
            });
        }
    }


    // 10. Демонстраційна реєстрація.

    const registerForm =
        document.getElementById("register-form");

    if (registerForm) {

        registerForm.noValidate = true;

        const fullname =
            document.getElementById("fullname");

        const email =
            document.getElementById("email");

        const password =
            document.getElementById("password");

        const confirmPassword =
            document.getElementById(
                "confirm-password"
            );

        const status =
            document.getElementById(
                "register-message"
            );

        const fields = [
            fullname,
            email,
            password,
            confirmPassword
        ];

        registerForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                fields.forEach(clearError);

                showStatus(status, "");

                let isValid = true;

                if (fullname.value.trim().length < 3) {

                    showError(
                        fullname,
                        "Введіть щонайменше 3 символи."
                    );

                    isValid = false;
                }

                if (
                    !emailPattern.test(email.value.trim())
                ) {

                    showError(
                        email,
                        "Введіть коректну електронну пошту."
                    );

                    isValid = false;
                }

                if (password.value.length < 8) {

                    showError(
                        password,
                        "Пароль повинен містити мінімум 8 символів."
                    );

                    isValid = false;
                }

                if (
                    confirmPassword.value.length < 8 ||
                    password.value !== confirmPassword.value
                ) {

                    showError(
                        confirmPassword,
                        "Паролі повинні збігатися та містити мінімум 8 символів."
                    );

                    isValid = false;
                }

                if (!isValid) {

                    const invalidField =
                        registerForm.querySelector(
                            ".is-invalid"
                        );

                    if (invalidField) {
                        invalidField.focus();
                    }

                    return;
                }

                // Демонстраційний перехід до профілю.
                // Паролі не зберігаються і не передаються.

                registerForm.reset();

                window.location.href = "profile.html";
            }
        );

        fields.forEach(field => {

            field.addEventListener(
                "input",
                function () {

                    clearError(field);
                    showStatus(status, "");
                }
            );
        });
    }


    // 11. Демонстраційна авторизація.

    const loginForm =
        document.getElementById("login-form");

    if (loginForm) {

        loginForm.noValidate = true;

        const email =
            document.getElementById("email");

        const password =
            document.getElementById("password");

        const status =
            document.getElementById("login-message");

        loginForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                clearError(email);
                clearError(password);

                showStatus(status, "");

                let isValid = true;

                if (
                    !emailPattern.test(email.value.trim())
                ) {

                    showError(
                        email,
                        "Введіть коректну електронну пошту."
                    );

                    isValid = false;
                }

                if (password.value.length < 8) {

                    showError(
                        password,
                        "Пароль повинен містити мінімум 8 символів."
                    );

                    isValid = false;
                }

                if (!isValid) {

                    const invalidField =
                        loginForm.querySelector(
                            ".is-invalid"
                        );

                    if (invalidField) {
                        invalidField.focus();
                    }

                    return;
                }

                // Справжня авторизація потребує сервера.

                loginForm.reset();

                window.location.href = "profile.html";
            }
        );

        [email, password].forEach(field => {

            field.addEventListener(
                "input",
                function () {

                    clearError(field);
                    showStatus(status, "");
                }
            );
        });
    }


    // 12. Запис до репетитора.

    const lessonForm =
        document.getElementById("lesson-form");

    const modal =
        document.getElementById("success-modal");

    const closeModal =
        document.getElementById("close-modal");

    if (lessonForm && modal && closeModal) {

        lessonForm.noValidate = true;

        const lessonMessage =
            document.getElementById("lesson-message");

        const subjectElement =
            document.querySelector(".teacher-subject");

        const modalTitle =
            document.getElementById("modal-title");

        const modalDescription =
            document.getElementById("modal-description");

        const submitButton =
            lessonForm.querySelector(
                'button[type="submit"]'
            );

        function openModal() {

            modal.hidden = false;

            document.body.style.overflow = "hidden";

            closeModal.focus();
        }

        function hideModal() {

            modal.hidden = true;

            document.body.style.overflow = "";

            if (submitButton) {
                submitButton.focus();
            }
        }

        lessonForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const language = lessonForm.querySelector(
                    'input[name="language"]:checked'
                );

                const grade = lessonForm.querySelector(
                    'input[name="grade"]:checked'
                );

                if (!language || !grade) {

                    showStatus(
                        lessonMessage,
                        "Будь ласка, оберіть мову викладання та клас.",
                        true
                    );

                    return;
                }

                showStatus(lessonMessage, "");

                const lessonData = {

                    subject: subjectElement
                        ? subjectElement.textContent.trim()
                        : "",

                    language: language.value,

                    grade: grade.value
                };

                console.log(
                    "Заявка на заняття:",
                    lessonData
                );

                // Демонстраційне підтвердження.

                if (modalTitle) {
                    modalTitle.textContent =
                        "ЗАЯВКУ СФОРМОВАНО!";
                }

                if (modalDescription) {
                    modalDescription.textContent =
                        "Ви успішно обрали параметри заняття. " +
                        "Це демонстраційна заявка.";
                }

                openModal();
            }
        );

        lessonForm.addEventListener(
            "change",
            function () {

                showStatus(lessonMessage, "");
            }
        );

        closeModal.addEventListener(
            "click",
            function () {

                hideModal();

                window.location.href = "profile.html";
            }
        );

        modal.addEventListener(
            "click",
            function (event) {

                if (event.target === modal) {
                    hideModal();
                }
            }
        );

        document.addEventListener(
            "keydown",
            function (event) {

                if (modal.hidden) {
                    return;
                }

                if (event.key === "Escape") {

                    hideModal();
                }

                if (event.key === "Tab") {

                    event.preventDefault();

                    closeModal.focus();
                }
            }
        );
    }

});