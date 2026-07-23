const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

const LANG_KEY = "n2g-lang";
const SUPPORTED_LANGS = ["am", "en", "ru"];
let translations = null;
let programsCatalog = [];

const getNestedValue = (obj, path) =>
  path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);

const getSavedLang = () => {
  const saved = localStorage.getItem(LANG_KEY);
  return SUPPORTED_LANGS.includes(saved) ? saved : "am";
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const renderPrograms = (lang) => {
  const flow = document.querySelector("[data-programs-flow]");
  if (!flow) return;

  flow.innerHTML = programsCatalog
    .map((program) => {
      const content = program[lang] || program.am || { title: "", text: "", list: [] };
      const list = Array.isArray(content.list) ? content.list : [];
      const reverseClass = program.reverse ? " reverse" : "";
      return `
        <article class="program-row${reverseClass} reveal reveal-stagger">
          <div class="program-media"><img src="${escapeHtml(program.image || "")}" alt="${escapeHtml(content.title || "")}" /></div>
          <div class="program-content">
            <h3>${escapeHtml(content.title || "")}</h3>
            <p>${escapeHtml(content.text || "")}</p>
            <ul class="mini-list">
              ${list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
        </article>
      `;
    })
    .join("");

  flow.querySelectorAll(".reveal").forEach((item) => {
    if (window.__n2gRevealObserver) window.__n2gRevealObserver.observe(item);
    else item.classList.add("show");
  });
};

const applyTranslations = (lang) => {
  if (!translations || !translations[lang]) return;

  const dict = translations[lang];
  document.documentElement.lang = dict.meta?.htmlLang || lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getNestedValue(dict, key);
    if (value == null) return;
    el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    const value = getNestedValue(dict, key);
    if (value == null) return;
    el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    const value = getNestedValue(dict, key);
    if (value == null) return;
    el.setAttribute("alt", value);
  });

  const page = document.body.dataset.page;
  if (page && dict.meta?.[`${page}Title`]) {
    document.title = dict.meta[`${page}Title`];
  }

  document.querySelectorAll(".lang-dot").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderPrograms(lang);
};

const setLanguage = (lang) => {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  localStorage.setItem(LANG_KEY, lang);
  applyTranslations(lang);
};

const initI18n = async () => {
  try {
    const response = await fetch("/api/content", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load content");
    const payload = await response.json();
    translations = payload.translations;
    programsCatalog = Array.isArray(payload.programs) ? payload.programs : [];

    const lang = getSavedLang();
    applyTranslations(lang);

    document.querySelectorAll(".lang-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (!nextLang) return;
        setLanguage(nextLang);
      });
    });
  } catch (error) {
    console.error(error);
  }
};

initI18n();

const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        if (entry.isIntersecting) {
          if (target.classList.contains("reveal-stagger")) {
            target.querySelectorAll(":scope > *").forEach((child, index) => {
              child.style.setProperty("--stagger", String(index));
            });
          }
          requestAnimationFrame(() => {
            target.classList.add("show");
          });
          if (!target.classList.contains("reveal-repeat")) {
            observer.unobserve(target);
          }
        } else if (target.classList.contains("reveal-repeat")) {
          target.classList.remove("show");
        }
      });
    },
    { threshold: 0.16 }
  );

  window.__n2gRevealObserver = observer;
  revealItems.forEach((item) => observer.observe(item));
}

const topbar = document.querySelector(".topbar");
if (topbar) {
  const syncTopbar = () => {
    topbar.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  syncTopbar();
  window.addEventListener("scroll", syncTopbar, { passive: true });
}

const statCounters = document.querySelectorAll(".stat-counter");
if (statCounters.length) {
  const animateCounter = (counter) => {
    if (counter.dataset.counted === "true") return;

    const target = Number(counter.dataset.target || "0");
    const duration = 1400;
    const start = performance.now();
    counter.dataset.counted = "true";

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      counter.textContent = String(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = String(target);
      }
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  statCounters.forEach((counter) => counterObserver.observe(counter));
}
