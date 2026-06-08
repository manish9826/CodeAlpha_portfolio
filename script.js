

const typingText = [
    "AI & ML Student",
    "Frontend Developer",
    "Competitive Programmer",
    "CodeChef Problem Solver"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    if (charIndex < typingText[textIndex].length) {

        typingElement.textContent +=
            typingText[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typingElement.textContent =
            typingText[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if (textIndex >= typingText.length) {
            textIndex = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});



function animateCounter(id, target) {

    const counter = document.getElementById(id);

    if (!counter) return;

    let count = 0;

    const speed = target / 100;

    const updateCounter = () => {

        if (count < target) {

            count += speed;

            counter.innerText =
                Math.floor(count) + "+";

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText =
                target + "+";
        }
    };

    updateCounter();
}

window.addEventListener("load", () => {

    animateCounter("counter1", 2000);
    animateCounter("counter2", 10);
    animateCounter("counter3", 5);

});




const themeBtn =
    document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (
            document.body.classList.contains("light-mode")
        ) {

            themeBtn.innerHTML =
                "🌙 Dark Mode";

        } else {

            themeBtn.innerHTML =
                "☀ Light Mode";
        }
    });
}



const topBtn =
    document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }
});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}



const sections =
    document.querySelectorAll("section");

function revealSections() {

    const trigger =
        window.innerHeight - 100;

    sections.forEach(section => {

        const top =
            section.getBoundingClientRect().top;

        if (top < trigger) {

            section.classList.add("active");
        }
    });
}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();




const navLinks =
    document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (
            pageYOffset >= sectionTop
        ) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active");
        }
    });
});



const form =
    document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const message =
            document.getElementById("message");

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {

            alert(
                "Please fill all fields!"
            );

            return;
        }

        alert(
            "Message Sent Successfully!"
        );

        form.reset();

    });
}

// Welcome Message
// ================================

window.addEventListener("load", () => {

    console.log(
        "Welcome to Manish Singh Portfolio 🚀"
    );

})