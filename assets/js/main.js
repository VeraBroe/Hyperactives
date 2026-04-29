(function () {
  var SUPPORTED_LANGUAGES = ["de", "en", "pl", "ro", "fr", "da", "no", "sv"];
  var currentLang = "de";

  function getLanguage() {
    return currentLang;
  }

  function setLanguage(lang) {
    if (SUPPORTED_LANGUAGES.indexOf(lang) !== -1) {
      currentLang = lang;
    } else {
      currentLang = "de";
    }
  }

  function applyTranslations(lang) {
    var dict = window.I18N && window.I18N[lang];
    var fallbackLangMap = {
      fr: "de",
      da: "de",
      no: "de",
      sv: "de"
    };
    var fallbackLang = fallbackLangMap[lang] || "en";
    var fallback = window.I18N && window.I18N[fallbackLang];
    if (!dict && !fallback) return;

    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict && dict[key]) {
        node.textContent = dict[key];
      } else if (fallback && fallback[key]) {
        node.textContent = fallback[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-placeholder");
      if (dict && dict[key]) {
        node.setAttribute("placeholder", dict[key]);
      } else if (fallback && fallback[key]) {
        node.setAttribute("placeholder", fallback[key]);
      }
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-content");
      if (dict && dict[key]) {
        node.setAttribute("content", dict[key]);
      } else if (fallback && fallback[key]) {
        node.setAttribute("content", fallback[key]);
      }
    });

    var select = document.getElementById("langSelect");
    if (select) {
      select.value = lang;
      select.setAttribute("aria-label", "Sprache waehlen");
    }
  }

  function initLanguageToggle() {
    var select = document.getElementById("langSelect");
    if (!select) return;

    select.addEventListener("change", function () {
      var next = select.value;
      if (SUPPORTED_LANGUAGES.indexOf(next) === -1) {
        next = "de";
      }
      setLanguage(next);
      applyTranslations(next);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageToggle();
    applyTranslations(getLanguage());
  });
})();
