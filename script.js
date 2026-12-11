// Small, purposeful interactions for the portfolio.

const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");
const scrollTopButton = document.getElementById("scrollTop");

// Mobile navigation
if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show-menu");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.innerHTML = isOpen
      ? '<i class="ri-close-line" aria-hidden="true"></i>'
      : '<i class="ri-menu-3-line" aria-hidden="true"></i>';
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show-menu");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.innerHTML = '<i class="ri-menu-3-line" aria-hidden="true"></i>';
    });
  });
}

// Header, scroll-to-top and active navigation state
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-menu a[href^='#']")];

function handleScroll() {
  const scrollY = window.scrollY;
  if (header) header.classList.toggle("sticky", scrollY > 24);
  if (scrollTopButton) scrollTopButton.classList.toggle("visible", scrollY > 500);

  let currentId = "home";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 170) currentId = section.id;
  });

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", active);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

if (scrollTopButton) {
  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Gentle reveal-on-scroll animations. Content remains visible if unsupported.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Typing effect with a reduced-motion fallback.
const typingText = document.getElementById("typing-text");
const roles = ["Aspiring Software Engineer", "Web Developer", "Java Developer", "Problem Solver"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typingText && !reduceMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const currentRole = roles[roleIndex];
    typingText.textContent = currentRole.slice(0, characterIndex);

    if (!deleting && characterIndex < currentRole.length) {
      characterIndex++;
      window.setTimeout(typeRole, 85);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(typeRole, 1350);
    } else if (characterIndex > 0) {
      characterIndex--;
      window.setTimeout(typeRole, 42);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeRole, 280);
    }
  }
  window.setTimeout(typeRole, 1500);
}

// Contact form: prepare an email in the visitor's email application.
// A real server-side form service would be needed to send messages directly.
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "Portfolio enquiry").trim();
    const message = String(formData.get("message") || "").trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:drishtygarg18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formNote) formNote.textContent = "Your email app should open with the message ready to send.";
    window.location.href = mailto;
  });
}
