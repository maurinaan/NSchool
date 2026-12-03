const tutors = document.querySelectorAll(".tutor-item");

tutors.forEach(tutor => {
    tutor.style.transition = "0.3s";
    tutor.style.borderRadius = "15px";
});

const main = document.querySelector("main");

if (main) {
    const info = document.createElement("p");
    info.textContent = "NSchool — навчайся із задоволенням!";
    info.classList.add("js-info");

    main.append(info);
}

const dateElement = document.getElementById("current-date");

if (dateElement) {
    dateElement.textContent =
        "Сьогодні: " + new Date().toLocaleDateString("uk-UA");
}

const showMore = document.getElementById("show-more");
const moreInfo = document.querySelector(".more-info");

if (showMore && moreInfo) {
    showMore.addEventListener("click", function() {
        moreInfo.hidden = !moreInfo.hidden;

        showMore.textContent = moreInfo.hidden
            ? "Показати більше"
            : "Показати менше";
    });
}

const themeButton = document.getElementById("theme-toggle");

function updateTheme(theme) {
    document.body.classList.toggle("dark-theme", theme === "dark");

    if (themeButton) {
        themeButton.textContent = theme === "dark" ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Увімкнути світлу тему"
                : "Увімкнути темну тему"
        );
    }

    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "light";

updateTheme(savedTheme);

if (themeButton) {
    themeButton.addEventListener("click", function() {
        const newTheme = document.body.classList.contains("dark-theme")
            ? "light"
            : "dark";

        updateTheme(newTheme);
    });
}

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("mouseenter", function() {
        this.classList.add("js-hover");
    });

    link.addEventListener("mouseleave", function() {
        this.classList.remove("js-hover");
    });
});

let fontSize = 16;

document.addEventListener("keydown", function(event) {
    if (event.target.matches("input, textarea")) {
        return;
    }

    if (event.key === "ArrowUp") {
        fontSize += 1;
    }

    if (event.key === "ArrowDown") {
        fontSize -= 1;
    }

    fontSize = Math.max(12, Math.min(fontSize, 24));

    document.body.style.fontSize = fontSize + "px";
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const messageError = document.getElementById("message-error");

        const successMessage =
            document.getElementById("contact-message");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        [name, email, message].forEach(field => {
            field.style.border = "";
        });

        let isValid = true;

        if (name.value.trim().length < 3) {
            nameError.textContent =
                "Ім'я повинно містити мінімум 3 символи.";
            name.style.border = "2px solid red";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent =
                "Введіть коректну електронну пошту.";
            email.style.border = "2px solid red";
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            messageError.textContent =
                "Повідомлення повинно містити мінімум 10 символів.";
            message.style.border = "2px solid red";
            isValid = false;
        }

        if (isValid) {
            console.log({
                name: name.value,
                email: email.value,
                message: message.value
            });

            contactForm.reset();

            successMessage.textContent =
                "Форма успішно надіслана!";
        } else {
            successMessage.textContent = "";
        }
    });
}

const lessonForm = document.getElementById("lesson-form");
const modal = document.getElementById("success-modal");
const closeModal = document.getElementById("close-modal");

if (lessonForm && modal && closeModal) {
    lessonForm.addEventListener("submit", function(event) {
        event.preventDefault();

        modal.hidden = false;
        closeModal.focus();
    });

    closeModal.addEventListener("click", function() {
        window.location.href = "profile.html";
    });
}