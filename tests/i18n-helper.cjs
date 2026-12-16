const { readdirSync, readFileSync } = require("node:fs");
const { resolve } = require("node:path");

const localesDir = resolve(__dirname, "..", "_locales");
const supportedLocales = readdirSync(localesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const localeMap = new Map(supportedLocales.map((locale) => [locale.toLowerCase(), locale]));

function resolveLocale(locale = "en") {
  const normalized = String(locale).replaceAll("-", "_").toLowerCase();
  return localeMap.get(normalized) ?? localeMap.get(normalized.split("_")[0]) ?? "en";
}

function createI18n(locale = "en") {
  const read = (language) => JSON.parse(readFileSync(resolve(localesDir, language, "messages.json"), "utf8"));
  const fallback = read("en");
  const messages = read(resolveLocale(locale));
  return {
    getUILanguage: () => locale,
    getMessage(key, substitutions = []) {
      const message = (messages[key] ?? fallback[key])?.message ?? "";
      const values = Array.isArray(substitutions) ? substitutions : [substitutions];
      return message.replace(/\$(\d)/g, (_, index) => values[Number(index) - 1] ?? "");
    }
  };
}

module.exports = { createI18n, resolveLocale, supportedLocales };
