const languageToggle = document.getElementById("languageToggle");
const translatable = document.querySelectorAll("[data-en][data-fa]");
const year = document.getElementById("year");
let currentLanguage = "en";

year.textContent = new Date().getFullYear();

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document.body.dir = language === "fa" ? "rtl" : "ltr";

  translatable.forEach((element) => {
    element.textContent = element.dataset[language];
  });

  languageToggle.textContent = language === "en" ? "فا" : "EN";
  languageToggle.setAttribute(
    "aria-label",
    language === "en" ? "Switch to Persian" : "Switch to English"
  );
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "fa" : "en");
});

setLanguage("en");
