// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Dark and light mode
const savedTheme = localStorage.getItem("bhavy-portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

function updateThemeIcon() {
  const isLight = document.body.classList.contains("light-theme");
  if (themeToggle) {
    themeToggle.innerHTML = isLight ? "☾" : "☼";
  }
}

updateThemeIcon();

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  localStorage.setItem(
    "bhavy-portfolio-theme",
    document.body.classList.contains("light-theme")
      ? "light"
      : "dark"
  );

  updateThemeIcon();
});

// Scroll reveal animation
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// Typing animation
const typedText = document.getElementById("typedText");

const phrases = [
  "Enthusiast",
  "Python Learner",
  "Machine Learning Explorer",
  "Data Science Enthusiast"
];

let phraseIndex = 0;
let charIndex = phrases[0].length;
let deleting = false;

function typeLoop() {
  if (!typedText) return;

  const current = phrases[phraseIndex];

  if (!deleting) {
    charIndex++;
    typedText.textContent = current.slice(0, charIndex);

    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedText.textContent = current.slice(0, charIndex);

    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 42 : 75);
}

setTimeout(typeLoop, 1800);

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();
  
  /* ========================================
   PROFESSIONAL SCROLL SPY
   Active Navigation Indicator
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition =
            window.scrollY + window.innerHeight * 0.35;

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        // Highlight the navigation link
        navLinks.forEach((link) => {

            const target = link.getAttribute("href");

            const isActive =
                target === "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });
    }

    // Update while scrolling
    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    // Update after clicking a navigation link
    navLinks.forEach((link) => {

        link.addEventListener("click", function () {

            const targetId =
                this.getAttribute("href").substring(1);

            navLinks.forEach((item) => {
                item.classList.remove("active");
                item.removeAttribute("aria-current");
            });

            this.classList.add("active");
            this.setAttribute("aria-current", "location");

        });

    });

    // Initial active section
    updateActiveNavigation();

});