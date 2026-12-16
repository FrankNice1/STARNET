/* ==========================================================================
   STARNET Smart WiFi — Main JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ---- Mobile Menu Toggle ----
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", isOpen);
      mobileToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    // Close menu when clicking a link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = "var(--shadow-lg)";
      } else {
        navbar.style.boxShadow = "none";
      }
    });
  }

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll(".reveal");

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // ---- Contact Form Handling ----
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    const formMessage = document.createElement("div");
    formMessage.className = "form-message";
    contactForm.parentNode.insertBefore(formMessage, contactForm.nextSibling);

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      // Simulate form submission (replace with real endpoint as needed)
      formMessage.style.display = "block";
      formMessage.className = "form-message success";
      formMessage.textContent =
        "Thank you! Your message has been sent. We'll get back to you shortly.";

      contactForm.reset();

      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});