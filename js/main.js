
// =========================================================
// BALIRAM KUMAR YADAV - QA AUTOMATION PORTFOLIO
// Main JavaScript
// =========================================================

"use strict";

// Wait until HTML is ready
document.addEventListener("DOMContentLoaded", () => {

  // =======================================================
  // 1. PAGE LOADER
  // =======================================================

  const pageLoader = document.getElementById("pageLoader");

  document.body.classList.add("loading");

  const hideLoader = () => {
    if (pageLoader) {
      pageLoader.classList.add("loaded");
    }

    document.body.classList.remove("loading");
  };

  // Hide loader after the page loads, with a fallback.
  window.addEventListener("load", hideLoader, { once: true });
  setTimeout(hideLoader, 2500);


  // =======================================================
  // 2. NAVBAR SCROLL EFFECT
  // =======================================================

  const header = document.getElementById("header");

  function handleNavbarScroll() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", handleNavbarScroll, {
    passive: true
  });

  handleNavbarScroll();


  // =======================================================
  // 3. MOBILE NAVIGATION
  // =======================================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;

    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.replace("fa-xmark", "fa-bars");
    }

    document.body.classList.remove("menu-open");
  }

  function toggleMobileMenu() {
    if (!navMenu || !menuToggle) return;

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }

    document.body.classList.toggle("menu-open", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMobileMenu);
  }

  // Close menu when a navigation link is selected.
  navLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Close mobile menu with Escape.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  // Close menu when clicking outside it.
  document.addEventListener("click", event => {
    if (
      navMenu &&
      menuToggle &&
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close menu when switching back to desktop.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMobileMenu();
    }
  });


  // =======================================================
  // 4. DARK / LIGHT THEME
  // =======================================================

  const themeToggle = document.getElementById("themeToggle");
  const themeToggleMobile = document.getElementById("themeToggleMobile");

  const root = document.documentElement;

  function getSavedTheme() {
    try {
      return localStorage.getItem("baliram-portfolio-theme");
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("baliram-portfolio-theme", theme);
    } catch {
      // Theme still works for the current page if storage is unavailable.
    }
  }

  function updateThemeIcons(theme) {
    const iconClass = theme === "dark" ? "fa-sun" : "fa-moon";

    [themeToggle, themeToggleMobile].forEach(button => {
      if (!button) return;

      const icon = button.querySelector("i");

      if (icon) {
        icon.className = `fa-solid ${iconClass}`;
      }

      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    updateThemeIcons(theme);
    saveTheme(theme);
  }

  // Dark mode is the default.
  const initialTheme = getSavedTheme() || "dark";

  applyTheme(initialTheme);

  function toggleTheme() {
    const currentTheme = root.getAttribute("data-theme") || "dark";

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (themeToggleMobile) {
    themeToggleMobile.addEventListener("click", toggleTheme);
  }


  // =======================================================
  // 5. HERO TYPING ANIMATION
  // =======================================================

  const typingText = document.getElementById("typingText");

  const roles = [
    "QA Automation Engineer",
    "Playwright Specialist",
    "Automation Enthusiast",
    "Software Tester",
    "Quality Advocate"
  ];

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function typeRole() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
      characterIndex++;

      typingText.textContent = currentRole.substring(
        0,
        characterIndex
      );

      if (characterIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeRole, 1500);
        return;
      }

    } else {
      characterIndex--;

      typingText.textContent = currentRole.substring(
        0,
        characterIndex
      );

      if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    const delay = deleting ? 45 : 85;

    setTimeout(typeRole, delay);
  }

  if (typingText) {
    if (reducedMotion) {
      typingText.textContent = roles[0];
    } else {
      typeRole();
    }
  }


  // =======================================================
  // 6. SCROLL REVEAL ANIMATION
  // =======================================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    // Fallback for older browsers.
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // =======================================================
  // 7. ANIMATED STATISTICS
  // =======================================================

  const counters = document.querySelectorAll(".counter");

  function animateCounter(counter) {

    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target)) return;

    const duration = 1600;
    const startTime = performance.now();

    function updateCounter(currentTime) {

      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      // Ease-out animation.
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        easedProgress * target
      );

      counter.textContent = currentValue.toLocaleString("en-IN");

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString("en-IN");
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            animateCounter(entry.target);

            observer.unobserve(entry.target);
          }

        });

      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });

  } else {
    counters.forEach(counter => {
      counter.textContent = counter.dataset.target;
    });
  }


  // =======================================================
  // 8. ACTIVE NAVIGATION BASED ON SCROLL POSITION
  // =======================================================

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const sectionId = entry.target.id;

          navLinks.forEach(link => {

            const isActive =
              link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

          });

        });

      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  // =======================================================
  // 9. CONTACT FORM VALIDATION
  // =======================================================

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  const recipientEmail = "ballubalrambca@gmail.com";

  const formFields = {
    name: {
      element: document.getElementById("name"),
      error: document.getElementById("nameError")
    },
    email: {
      element: document.getElementById("email"),
      error: document.getElementById("emailError")
    },
    subject: {
      element: document.getElementById("subject"),
      error: document.getElementById("subjectError")
    },
    message: {
      element: document.getElementById("message"),
      error: document.getElementById("messageError")
    }
  };

  function setFieldError(field, message) {

    if (!field.element || !field.error) return;

    field.error.textContent = message;

    field.element.classList.toggle("invalid", Boolean(message));

    field.element.setAttribute(
      "aria-invalid",
      String(Boolean(message))
    );
  }

  function validateForm() {

    let isValid = true;

    const name = formFields.name.element.value.trim();
    const email = formFields.email.element.value.trim();
    const subject = formFields.subject.element.value.trim();
    const message = formFields.message.element.value.trim();

    // Validate name.
    if (name.length < 2) {
      setFieldError(formFields.name, "Please enter at least 2 characters.");
      isValid = false;
    } else {
      setFieldError(formFields.name, "");
    }

    // Validate email.
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setFieldError(formFields.email, "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(formFields.email, "");
    }

    // Validate subject.
    if (subject.length < 3) {
      setFieldError(formFields.subject, "Please enter a subject.");
      isValid = false;
    } else {
      setFieldError(formFields.subject, "");
    }

    // Validate message.
    if (message.length < 10) {
      setFieldError(formFields.message, "Message must contain at least 10 characters.");
      isValid = false;
    } else {
      setFieldError(formFields.message, "");
    }

    return isValid;
  }

  // Remove validation errors while the user edits.
  Object.values(formFields).forEach(field => {

    if (!field.element) return;

    field.element.addEventListener("input", () => {

      if (field.error) {
        field.error.textContent = "";
      }

      field.element.classList.remove("invalid");

      field.element.setAttribute("aria-invalid", "false");

      if (formFeedback) {
        formFeedback.textContent = "";
        formFeedback.classList.remove("error");
      }
    });
  });

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (formFeedback) {
        formFeedback.textContent = "";
        formFeedback.classList.remove("error");
      }

      if (!validateForm()) {

        const firstInvalid = contactForm.querySelector(".invalid");

        if (firstInvalid) {
          firstInvalid.focus();
        }

        if (formFeedback) {
          formFeedback.textContent =
            "Please correct the highlighted fields.";
          formFeedback.classList.add("error");
        }

        return;
      }

      const name = formFields.name.element.value.trim();
      const email = formFields.email.element.value.trim();
      const subject = formFields.subject.element.value.trim();
      const message = formFields.message.element.value.trim();

      // Prepare a mailto email.
      const emailSubject = encodeURIComponent(
        `Portfolio Contact: ${subject}`
      );

      const emailBody = encodeURIComponent(
        `Hello Baliram,\n\n` +
        `${message}\n\n` +
        `Regards,\n${name}\n` +
        `Contact Email: ${email}`
      );

      const mailtoURL =
        `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;

      if (formFeedback) {
        formFeedback.textContent =
          "Opening your email application. Please send the prepared message.";
      }

      // Open the user's default email application.
      window.location.href = mailtoURL;

    });
  }


  // =======================================================
  // 10. BACK TO TOP
  // =======================================================

  const backToTop = document.getElementById("backToTop");

  if (backToTop) {

    backToTop.addEventListener("click", event => {

      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });

    });
  }


  // =======================================================
  // 11. AUTOMATIC COPYRIGHT YEAR
  // =======================================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // =======================================================
  // 12. ACCESSIBILITY: INITIAL ARIA STATES
  // =======================================================

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }

  // Set initial theme icons.
  updateThemeIcons(root.getAttribute("data-theme") || "dark");

});
