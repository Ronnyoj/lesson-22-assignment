// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuToggle.textContent = "✕";

    } else {

        menuToggle.textContent = "☰";

    }

});


// Close menu after selecting a link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

    });

});


// ===============================
// DARK AND LIGHT MODE
// ===============================

const themeToggle = document.getElementById("themeToggle");


themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }

});


// Remember selected theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

}


// ===============================
// GIT KNOWLEDGE QUIZ
// ===============================

const quizOptions = document.querySelectorAll(".quiz-option");

const quizResult = document.getElementById("quizResult");

const resetQuiz = document.getElementById("resetQuiz");


quizOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        // Disable all options after answering

        quizOptions.forEach(function(button) {

            button.disabled = true;

        });


        if (option.dataset.answer === "correct") {

            quizResult.textContent =
                "Correct! git commit saves staged changes into repository history.";

        } else {

            quizResult.textContent =
                "Not quite! The correct answer is git commit.";

        }

    });

});


// Reset quiz

resetQuiz.addEventListener("click", function() {

    quizOptions.forEach(function(option) {

        option.disabled = false;

    });

    quizResult.textContent = "";

});


// ===============================
// FEEDBACK FORM
// ===============================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh

    event.preventDefault();


    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check required fields

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please complete all fields.";

        return;

    }


    // Validate email address

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Display success message

    formMessage.textContent =
        "Thank you, " + name + "! Your feedback has been received.";

    
    // Clear form

    contactForm.reset();

});