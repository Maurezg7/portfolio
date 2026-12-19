export type Lang = "es" | "en";

type Messages = Record<string, string>;

let lang: Lang = "es";
let messages: Messages | null = null;
let loading: Promise<Messages> | null = null;

// El diccionario inglés va en un chunk aparte: en español no se descarga.
function loadEnglish(): Promise<Messages> {
  loading ??= import("./i18n-en")
    .then((mod) => {
      messages = mod.default;
      return messages;
    })
    .catch((error) => {
      loading = null;
      throw error;
    });
  return loading;
}

export function getLang(): Lang {
  return lang;
}

export function t(key: string): string {
  if (lang === "es" || !messages) return "";
  return messages[key] ?? "";
}

function apply(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const value = t(key);
    if (lang === "en" && value) el.textContent = value;
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-list]").forEach((list) => {
    const key = list.dataset.i18nList;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (!value) return;
    const parts = value.split("||");
    const items = list.querySelectorAll("li");
    parts.forEach((part, index) => {
      if (items[index]) items[index].textContent = part;
    });
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value && "placeholder" in el) (el as HTMLInputElement).placeholder = value;
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value) el.setAttribute("aria-label", value);
  });

  root.querySelectorAll<HTMLImageElement>("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (!key || lang !== "en") return;
    const value = t(key);
    if (value) el.alt = value;
  });

  root.querySelectorAll<HTMLAnchorElement>("[data-href-es][data-href-en]").forEach((el) => {
    const href = lang === "en" ? el.dataset.hrefEn : el.dataset.hrefEs;
    if (href) el.setAttribute("href", href);
  });

  document.documentElement.lang = lang === "en" ? "en" : "es";
  document.querySelectorAll<HTMLButtonElement>("[data-set-lang]").forEach((button) => {
    button.classList.toggle("is-on", button.dataset.setLang === lang);
    button.setAttribute("aria-pressed", button.dataset.setLang === lang ? "true" : "false");
  });
}

export async function setLang(next: Lang) {
  if (next === lang) return;
  lang = next;
  localStorage.setItem("portfolio-lang", next);
  if (next === "es") {
    window.location.reload();
    return;
  }
  try {
    await loadEnglish();
  } catch {
    lang = "es";
    localStorage.setItem("portfolio-lang", "es");
    apply();
    return;
  }
  if (lang === "en") apply();
}

export function installGlobals() {
  const runtime = window as Window & {
    __portfolioT?: (key: string) => string;
    __portfolioLang?: () => Lang;
  };
  runtime.__portfolioT = t;
  runtime.__portfolioLang = () => lang;
}

export function initLanguage() {
  installGlobals();
  const saved = localStorage.getItem("portfolio-lang");
  lang = saved === "en" ? "en" : "es";
  apply();
  if (lang === "en" && !messages) {
    void loadEnglish()
      .then(() => {
        if (lang === "en") apply();
      })
      .catch(() => {
        if (lang !== "en") return;
        lang = "es";
        localStorage.setItem("portfolio-lang", "es");
        apply();
      });
  }

  const runtime = window as Window & {
    __langClick?: (event: Event) => void;
    __setPortfolioLang?: (next: Lang) => void | Promise<void>;
  };
  runtime.__setPortfolioLang = setLang;
  if (runtime.__langClick) document.removeEventListener("click", runtime.__langClick);
  runtime.__langClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("[data-set-lang]");
    if (!button?.dataset.setLang) return;
    const next = button.dataset.setLang === "en" ? "en" : "es";
    void runtime.__setPortfolioLang?.(next);
  };
  document.addEventListener("click", runtime.__langClick);
}

export function translateElement(el: HTMLElement, key: string) {
  el.dataset.i18n = key;
  const value = t(key);
  if (lang === "en" && value) el.textContent = value;
}
