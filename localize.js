(() => {
  document.documentElement.lang = chrome.i18n.getMessage("htmlLang") || "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = chrome.i18n.getMessage(element.dataset.i18n);
  });
})();
