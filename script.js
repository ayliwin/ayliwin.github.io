
document.addEventListener("DOMContentLoaded", () => {
  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  // Current language
  let currentLanguage = "en";

  // Update page language
  function setLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.body.dir = language === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-fa]").forEach((element) => {
      element.innerHTML =
        language === "fa"
          ? element.getAttribute("data-fa")
          : element.getAttribute("data-en");
    });

    if (languageToggle) {
      languageToggle.textContent = language === "fa" ? "EN" : "FA";
      languageToggle.setAttribute(
        "aria-label",
        language === "fa" ? "Switch to English" : "تغییر زبان به فارسی"
      );
    }
  }

  // Language button
  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      setLanguage(currentLanguage === "en" ? "fa" : "en");
    });
  }

  // Mobile navigation
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal sections on scroll
  const revealElements = document.querySelectorAll(
    ".reveal, .section, .project-card, .skill-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // Update footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Set initial language
  setLanguage("en");
});
