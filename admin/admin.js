const TOKEN_KEY = "n2g-admin-token";
const LANGS = ["am", "en", "ru"];

const SECTIONS = [
  { id: "settings", title: "Կոնտակտներ", hint: "Հեռախոս, email և հասցե՝ բոլոր լեզուների համար։" },
  { id: "nav", title: "Մենյու", hint: "Նավիգացիայի կոճակների անունները։" },
  { id: "home", title: "Գլխավոր", hint: "Ամեն բլոկ՝ վերնագիր վերևում, տեքստը տակը։" },
  { id: "about", title: "Մեր մասին", hint: "Ամեն բլոկ՝ վերնագիր վերևում, տեքստը տակը։" },
  { id: "programs", title: "Ծրագրեր", hint: "Յուրաքանչյուր դասընթաց՝ մեկ բլոկ (վերնագիր, նկարագրություն, կետեր)։" },
  { id: "admissions", title: "Ընդունելություն", hint: "Ամեն բլոկ՝ վերնագիր վերևում, տեքստը տակը։" },
  { id: "contact", title: "Կապ էջ", hint: "Ամեն բլոկ՝ վերնագիր վերևում, տեքստը տակը։" },
];

const PAGE_BLOCKS = {
  nav: [
    { type: "title", key: "home", label: "Գլխավոր" },
    { type: "title", key: "about", label: "Մեր մասին" },
    { type: "title", key: "programs", label: "Ծրագրեր" },
    { type: "title", key: "admissions", label: "Ընդունելություն" },
    { type: "title", key: "contact", label: "Կապ" },
  ],
  home: [
    { type: "headingText", titleKey: "title", textKey: "eyebrow", label: "Hero վերնագիր" },
    { type: "text", key: "founded", label: "Հիմնադրման տեքստ" },
    { type: "text", key: "mission", label: "Առաքելություն" },
    { type: "title", key: "ctaPrograms", label: "Կոճակ՝ ծրագրեր" },
    { type: "title", key: "ctaContact", label: "Կոճակ՝ կապ" },
    { type: "headingText", titleKey: "trust1Title", textKey: "trust1Text", label: "Trust 1" },
    { type: "headingText", titleKey: "trust2Title", textKey: "trust2Text", label: "Trust 2" },
    { type: "headingText", titleKey: "trust3Title", textKey: "trust3Text", label: "Trust 3" },
    { type: "headingText", titleKey: "trust4Title", textKey: "trust4Text", label: "Trust 4" },
    { type: "headingText", titleKey: "statsTitle", textKey: "stat1", label: "Թվեր / label 1" },
    { type: "title", key: "stat2", label: "Թիվ 2 label" },
    { type: "title", key: "stat3", label: "Թիվ 3 label" },
    { type: "title", key: "stat4", label: "Թիվ 4 label" },
    { type: "headingText", titleKey: "whatTitle", textKey: "whatIntro", label: "Ինչ ենք անում" },
    { type: "text", key: "what1", label: "Կետ 1" },
    { type: "text", key: "what2", label: "Կետ 2" },
    { type: "text", key: "what3", label: "Կետ 3" },
    { type: "headingText", titleKey: "projectsTitle", textKey: "project1", label: "Պրոյեկտներ" },
    { type: "text", key: "project2", label: "Պրոյեկտ 2" },
    { type: "text", key: "project3", label: "Պրոյեկտ 3" },
    { type: "headingText", titleKey: "teamTitle", textKey: "teamIntro", label: "Թիմ" },
    { type: "text", key: "team1", label: "Թիմ 1" },
    { type: "text", key: "team2", label: "Թիմ 2" },
    { type: "text", key: "team3", label: "Թիմ 3" },
    { type: "text", key: "team4", label: "Թիմ 4" },
    { type: "text", key: "team5", label: "Թիմ 5" },
    { type: "title", key: "tracksTitle", label: "Ուղղություններ վերնագիր" },
    { type: "headingText", titleKey: "locationTitle", textKey: "location1", label: "Կապ և տեղակայություն" },
    { type: "text", key: "location2", label: "Հեռախոս տող" },
    { type: "text", key: "location3", label: "Email տող" },
    { type: "text", key: "location4", label: "Ընդունելություն տող" },
    { type: "title", key: "locationCta", label: "Կոնտակտներ կոճակ" },
    { type: "headingText", titleKey: "ctaTitle", textKey: "ctaEyebrow", label: "CTA բլոկ" },
    { type: "text", key: "ctaText", label: "CTA տեքստ" },
    { type: "title", key: "ctaAdmissions", label: "CTA կոճակ 1" },
    { type: "title", key: "ctaConsult", label: "CTA կոճակ 2" },
    { type: "headingText", titleKey: "ctaPoint1Title", textKey: "ctaPoint1Text", label: "CTA կետ 1" },
    { type: "headingText", titleKey: "ctaPoint2Title", textKey: "ctaPoint2Text", label: "CTA կետ 2" },
    { type: "headingText", titleKey: "ctaPoint3Title", textKey: "ctaPoint3Text", label: "CTA կետ 3" },
  ],
  about: [
    { type: "headingText", titleKey: "title", textKey: "eyebrow", label: "Hero" },
    { type: "text", key: "founded", label: "Հիմնադրում" },
    { type: "text", key: "founder", label: "Հիմնադիր" },
    { type: "text", key: "intro", label: "Ներածություն" },
    { type: "headingText", titleKey: "missionTitle", textKey: "missionText", label: "Առաքելություն" },
    { type: "headingText", titleKey: "approachTitle", textKey: "approachText", label: "Մոտեցում պատվերներին" },
    { type: "title", key: "storyTitle", label: "Պատմություն վերնագիր" },
    { type: "text", key: "story1", label: "Պատմություն 1" },
    { type: "text", key: "story2", label: "Պատմություն 2" },
    { type: "text", key: "story3", label: "Պատմություն 3" },
    { type: "text", key: "story4", label: "Պատմություն 4" },
    { type: "title", key: "teamTitle", label: "Թիմի վերնագիր" },
    { type: "headingText", titleKey: "member1Name", textKey: "member1Role", label: "Անդամ 1" },
    { type: "headingText", titleKey: "member2Name", textKey: "member2Role", label: "Անդամ 2" },
    { type: "headingText", titleKey: "member3Name", textKey: "member3Role", label: "Անդամ 3" },
    { type: "headingText", titleKey: "member4Name", textKey: "member4Role", label: "Անդամ 4" },
    { type: "headingText", titleKey: "member5Name", textKey: "member5Role", label: "Անդամ 5" },
    { type: "headingText", titleKey: "member6Name", textKey: "member6Role", label: "Անդամ 6" },
    { type: "headingText", titleKey: "member7Name", textKey: "member7Role", label: "Անդամ 7" },
  ],
  admissions: [
    { type: "headingText", titleKey: "title", textKey: "eyebrow", label: "Hero" },
    { type: "text", key: "intro", label: "Ներածություն" },
    { type: "title", key: "stepsTitle", label: "Քայլեր վերնագիր" },
    { type: "text", key: "step1", label: "Քայլ 1" },
    { type: "text", key: "step2", label: "Քայլ 2" },
    { type: "text", key: "step3", label: "Քայլ 3" },
    { type: "title", key: "provideTitle", label: "Ինչ ենք ապահովում" },
    { type: "text", key: "provide1", label: "Ապահովում 1" },
    { type: "text", key: "provide2", label: "Ապահովում 2" },
    { type: "text", key: "provide3", label: "Ապահովում 3" },
    { type: "title", key: "whoTitle", label: "Ովքեր կարող են դիմել" },
    { type: "text", key: "who1", label: "Դիմորդ 1" },
    { type: "text", key: "who2", label: "Դիմորդ 2" },
    { type: "text", key: "who3", label: "Դիմորդ 3" },
    { type: "text", key: "who4", label: "Դիմորդ 4" },
    { type: "title", key: "dataTitle", label: "Պահանջվող տվյալներ" },
    { type: "text", key: "data1", label: "Տվյալ 1" },
    { type: "text", key: "data2", label: "Տվյալ 2" },
    { type: "text", key: "data3", label: "Տվյալ 3" },
    { type: "title", key: "formatTitle", label: "Մեկնարկի ձևաչափ" },
    { type: "text", key: "format1", label: "Ձևաչափ 1" },
    { type: "text", key: "format2", label: "Ձևաչափ 2" },
    { type: "text", key: "format3", label: "Ձևաչափ 3" },
    { type: "title", key: "resultTitle", label: "Արդյունք" },
    { type: "text", key: "result1", label: "Արդյունք 1" },
    { type: "text", key: "result2", label: "Արդյունք 2" },
    { type: "text", key: "result3", label: "Արդյունք 3" },
    { type: "title", key: "faqTitle", label: "FAQ վերնագիր" },
    { type: "headingText", titleKey: "faq1q", textKey: "faq1a", label: "FAQ 1" },
    { type: "headingText", titleKey: "faq2q", textKey: "faq2a", label: "FAQ 2" },
    { type: "headingText", titleKey: "faq3q", textKey: "faq3a", label: "FAQ 3" },
    { type: "headingText", titleKey: "nextTitle", textKey: "nextText", label: "Հաջորդ քայլ" },
  ],
  contact: [
    { type: "headingText", titleKey: "title", textKey: "eyebrow", label: "Hero" },
    { type: "text", key: "intro", label: "Ներածություն" },
    { type: "headingText", titleKey: "addressLabel", textKey: "addressValue", label: "Հասցե" },
    { type: "headingText", titleKey: "phoneLabel", textKey: "phoneValue", label: "Հեռախոս" },
    { type: "headingText", titleKey: "emailLabel", textKey: "emailValue", label: "Email" },
    { type: "title", key: "formatTitle", label: "Աշխատանքի ձևաչափ" },
    { type: "text", key: "format1", label: "Ձևաչափ 1" },
    { type: "text", key: "format2", label: "Ձևաչափ 2" },
    { type: "text", key: "format3", label: "Ձևաչափ 3" },
    { type: "headingText", titleKey: "learnTitle", textKey: "learnText", label: "Ուսուցման հարցեր" },
    { type: "text", key: "learn1", label: "Ուսուցում 1" },
    { type: "text", key: "learn2", label: "Ուսուցում 2" },
    { type: "text", key: "learn3", label: "Ուսուցում 3" },
    { type: "headingText", titleKey: "orderTitle", textKey: "orderText", label: "Պատվերներ" },
    { type: "text", key: "order1", label: "Պատվեր 1" },
    { type: "text", key: "order2", label: "Պատվեր 2" },
    { type: "text", key: "order3", label: "Պատվեր 3" },
    { type: "headingText", titleKey: "quickTitle", textKey: "quickText", label: "Օպերատիվ կապ" },
    { type: "text", key: "quick1", label: "Quick 1" },
    { type: "text", key: "quick2", label: "Quick 2" },
    { type: "text", key: "quick3", label: "Quick 3" },
    { type: "title", key: "messageTitle", label: "Հաղորդագրություն" },
    { type: "text", key: "message1", label: "Հաղորդագրություն 1" },
    { type: "text", key: "message2", label: "Հաղորդագրություն 2" },
    { type: "text", key: "message3", label: "Հաղորդագրություն 3" },
    { type: "headingText", titleKey: "approachTitle", textKey: "approachText", label: "Աշխատանքային մոտեցում" },
  ],
};

let token = localStorage.getItem(TOKEN_KEY) || "";
let translations = null;
let programs = [];
let activeSection = "programs";
let activeLang = "am";

const loginView = document.getElementById("login-view");
const adminView = document.getElementById("admin-view");
const loginForm = document.getElementById("login-form");
const loginPassword = document.getElementById("login-password");
const loginError = document.getElementById("login-error");
const sectionNav = document.getElementById("section-nav");
const sectionTitle = document.getElementById("section-title");
const sectionHint = document.getElementById("section-hint");
const editorRoot = document.getElementById("editor-root");
const saveBtn = document.getElementById("save-btn");
const logoutBtn = document.getElementById("logout-btn");
const saveStatus = document.getElementById("save-status");

const escapeAttr = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

const escapeText = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;");

const api = async (url, options = {}) => {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers["x-admin-token"] = token;
  const response = await fetch(url, { ...options, headers });
  if (response.status === 401) {
    token = "";
    localStorage.removeItem(TOKEN_KEY);
    showLogin();
    throw new Error("Unauthorized");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
};

const showLogin = () => {
  loginView.classList.remove("hidden");
  adminView.classList.add("hidden");
};

const showAdmin = () => {
  loginView.classList.add("hidden");
  adminView.classList.remove("hidden");
};

const val = (section, key) => translations?.[activeLang]?.[section]?.[key] ?? "";

const collectBlocks = () => {
  if (!editorRoot.children.length) return;

  if (activeSection === "settings") {
    const phone = editorRoot.querySelector('[data-settings="phone"]')?.value?.trim() || "";
    const email = editorRoot.querySelector('[data-settings="email"]')?.value?.trim() || "";
    const address = {
      am: editorRoot.querySelector('[data-settings="address-am"]')?.value?.trim() || "",
      en: editorRoot.querySelector('[data-settings="address-en"]')?.value?.trim() || "",
      ru: editorRoot.querySelector('[data-settings="address-ru"]')?.value?.trim() || "",
    };
    LANGS.forEach((lang) => {
      const addr = address[lang] || address.am;
      translations[lang].common.footerMeta = `${addr} • ${phone} • ${email}`;
      translations[lang].contact.phoneValue = phone;
      translations[lang].contact.emailValue = email;
      translations[lang].contact.addressValue = addr;
    });
    return;
  }

  if (activeSection === "programs") {
    programs = [...editorRoot.querySelectorAll("[data-program-id]")].map((card, index) => {
      const id = card.dataset.programId || `program-${Date.now()}-${index}`;
      const prev = programs.find((item) => item.id === id) || {
        am: { title: "", text: "", list: [] },
        en: { title: "", text: "", list: [] },
        ru: { title: "", text: "", list: [] },
      };
      const image = card.querySelector('[data-field="image"]')?.value?.trim() || "";
      const reverse = Boolean(card.querySelector('[data-field="reverse"]')?.checked);
      const title = card.querySelector('[data-field="title"]')?.value || "";
      const text = card.querySelector('[data-field="text"]')?.value || "";
      const list = (card.querySelector('[data-field="list"]')?.value || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      return {
        ...prev,
        id,
        image,
        reverse,
        [activeLang]: { title, text, list },
      };
    });

    const pageTitle = editorRoot.querySelector('[data-page-field="title"]')?.value;
    const pageEyebrow = editorRoot.querySelector('[data-page-field="eyebrow"]')?.value;
    const pageIntro = editorRoot.querySelector('[data-page-field="intro"]')?.value;
    if (!translations[activeLang].programs) translations[activeLang].programs = {};
    if (pageEyebrow != null) translations[activeLang].programs.eyebrow = pageEyebrow;
    if (pageTitle != null) translations[activeLang].programs.title = pageTitle;
    if (pageIntro != null) translations[activeLang].programs.intro = pageIntro;
    return;
  }

  if (activeSection === "nav") {
    editorRoot.querySelectorAll("[data-key]").forEach((el) => {
      translations[activeLang].nav[el.dataset.key] = el.value;
    });
    return;
  }

  const section = activeSection;
  editorRoot.querySelectorAll("[data-key]").forEach((el) => {
    if (!translations[activeLang][section]) translations[activeLang][section] = {};
    translations[activeLang][section][el.dataset.key] = el.value;
  });
};

const blockHeadingText = (label, titleKey, textKey, section) => `
  <article class="block">
    <div class="block-head">
      <p class="block-label">${label}</p>
      <span class="block-badge">Վերնագիր + տեքստ</span>
    </div>
    <div class="block-body">
      <div class="field">
        <div class="field-label"><label>Վերնագիր</label></div>
        <input class="title-input" data-key="${titleKey}" value="${escapeAttr(val(section, titleKey))}" placeholder="Օր. Frontend Development" />
      </div>
      <div class="field">
        <div class="field-label"><label>Տեքստ</label></div>
        <textarea class="text-input" data-key="${textKey}" placeholder="Նկարագրություն...">${escapeText(val(section, textKey))}</textarea>
      </div>
    </div>
  </article>
`;

const blockTitle = (label, key, section) => `
  <article class="block">
    <div class="block-head">
      <p class="block-label">${label}</p>
      <span class="block-badge">Վերնագիր</span>
    </div>
    <div class="block-body">
      <div class="field">
        <div class="field-label"><label>Վերնագիր</label></div>
        <input class="title-input" data-key="${key}" value="${escapeAttr(val(section, key))}" placeholder="Վերնագիր" />
      </div>
    </div>
  </article>
`;

const blockText = (label, key, section) => `
  <article class="block">
    <div class="block-head">
      <p class="block-label">${label}</p>
      <span class="block-badge">Տեքստ</span>
    </div>
    <div class="block-body">
      <div class="field">
        <div class="field-label"><label>Տեքստ</label></div>
        <textarea class="text-input" data-key="${key}" placeholder="Տեքստ...">${escapeText(val(section, key))}</textarea>
      </div>
    </div>
  </article>
`;

const renderLangTabs = () => `
  <div class="toolbar">
    <div class="lang-tabs">
      ${LANGS.map(
        (lang) =>
          `<button type="button" data-lang-tab="${lang}" class="${lang === activeLang ? "active" : ""}">${lang.toUpperCase()}</button>`
      ).join("")}
    </div>
    <span class="block-hint">Լեզու → խմբագրում → Պահպանել</span>
  </div>
`;

const renderSettings = () => `
  <article class="settings-card">
    <h3>Հիմնական կոնտակտներ</h3>
    <div class="settings-grid">
      <div class="meta-row"><label>Հեռախոս</label><input data-settings="phone" value="${escapeAttr(translations.am.contact.phoneValue)}" /></div>
      <div class="meta-row"><label>Email</label><input data-settings="email" value="${escapeAttr(translations.am.contact.emailValue)}" /></div>
      <div class="meta-row"><label>Հասցե AM</label><input data-settings="address-am" value="${escapeAttr(translations.am.contact.addressValue)}" /></div>
      <div class="meta-row"><label>Հասցե EN</label><input data-settings="address-en" value="${escapeAttr(translations.en.contact.addressValue)}" /></div>
      <div class="meta-row"><label>Հասցե RU</label><input data-settings="address-ru" value="${escapeAttr(translations.ru.contact.addressValue)}" /></div>
    </div>
  </article>
`;

const renderPrograms = () => {
  const page = translations[activeLang].programs || {};
  return `
    ${renderLangTabs()}
    <article class="block">
      <div class="block-head">
        <p class="block-label">Էջի վերնագիր</p>
        <span class="block-badge">Էջ</span>
      </div>
      <div class="block-body">
        <div class="field">
          <div class="field-label"><label>Վերնագիր</label></div>
          <input class="title-input" data-page-field="title" value="${escapeAttr(page.title || "")}" placeholder="Օր. Ուսումնական ուղղություններ" />
        </div>
        <div class="field">
          <div class="field-label"><label>Փոքր վերնագիր</label><span class="optional">eyebrow</span></div>
          <input data-page-field="eyebrow" value="${escapeAttr(page.eyebrow || "")}" placeholder="Օր. Ծրագրեր" />
        </div>
        <div class="field">
          <div class="field-label"><label>Ներածություն</label></div>
          <textarea class="text-input" data-page-field="intro" placeholder="Էջի նկարագրություն...">${escapeText(page.intro || "")}</textarea>
        </div>
      </div>
    </article>
    <div class="block-actions standalone">
      <button type="button" class="btn-add" id="add-program-btn">+ Ավելացնել դասընթաց</button>
    </div>
    ${programs
      .map((program, index) => {
        const content = program[activeLang] || { title: "", text: "", list: [] };
        const list = Array.isArray(content.list) ? content.list.join("\n") : "";
        return `
          <article class="block" data-program-id="${escapeAttr(program.id || `program-${index}`)}">
            <div class="block-head">
              <p class="block-label">Դասընթաց ${index + 1}</p>
              <span class="block-badge">Բլոկ</span>
            </div>
            <div class="block-body">
              <div class="field">
                <div class="field-label"><label>Վերնագիր</label></div>
                <input class="title-input" data-field="title" value="${escapeAttr(content.title || "")}" placeholder="Օր. Frontend Development" />
              </div>
              <div class="field">
                <div class="field-label"><label>Նկարագրություն</label></div>
                <textarea class="text-input" data-field="text" placeholder="Կարճ նկարագրություն դասընթացի մասին...">${escapeText(content.text || "")}</textarea>
              </div>
              <div class="field">
                <div class="field-label"><label>Ծրագրի կետեր</label></div>
                <textarea class="list-input" data-field="list" placeholder="HTML, CSS&#10;JavaScript&#10;React">${escapeText(list)}</textarea>
                <p class="field-hint">Ամեն տող = մեկ կետ կայքում</p>
              </div>
              <div class="field-row">
                <div class="field">
                  <div class="field-label"><label>Նկարի հղում</label><span class="optional">URL</span></div>
                  <input data-field="image" value="${escapeAttr(program.image || "")}" placeholder="/images/frontend.jpg" />
                </div>
                <label class="check-field">
                  <input type="checkbox" data-field="reverse" ${program.reverse ? "checked" : ""} />
                  Նկարը աջում
                </label>
              </div>
              <div class="block-actions">
                <button type="button" class="danger" data-remove-program>Ջնջել դասընթացը</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("")}
  `;
};

const renderPageBlocks = (section) => {
  const blocks = PAGE_BLOCKS[section] || [];
  return `
    ${renderLangTabs()}
    ${blocks
      .map((block) => {
        if (block.type === "headingText") return blockHeadingText(block.label, block.titleKey, block.textKey, section);
        if (block.type === "title") return blockTitle(block.label, block.key, section);
        return blockText(block.label, block.key, section);
      })
      .join("")}
  `;
};

const bindLangTabs = () => {
  editorRoot.querySelectorAll("[data-lang-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.langTab;
      if (nextLang === activeLang) return;
      collectBlocks();
      activeLang = nextLang;
      renderSection({ skipCollect: true });
    });
  });
};

const renderSection = ({ skipCollect = false } = {}) => {
  if (!skipCollect && editorRoot.children.length) collectBlocks();
  const section = SECTIONS.find((item) => item.id === activeSection);
  sectionTitle.textContent = section?.title || "";
  if (sectionHint) sectionHint.textContent = section?.hint || "";

  if (activeSection === "settings") {
    editorRoot.innerHTML = renderSettings();
  } else if (activeSection === "programs") {
    editorRoot.innerHTML = renderPrograms();
    bindLangTabs();
    document.getElementById("add-program-btn")?.addEventListener("click", () => {
      collectBlocks();
      programs.push({
        id: `program-${Date.now()}`,
        image: "",
        reverse: false,
        am: { title: "", text: "", list: [] },
        en: { title: "", text: "", list: [] },
        ru: { title: "", text: "", list: [] },
      });
      renderSection({ skipCollect: true });
    });
    editorRoot.querySelectorAll("[data-remove-program]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.closest("[data-program-id]")?.dataset.programId;
        collectBlocks();
        programs = programs.filter((item) => item.id !== id);
        renderSection({ skipCollect: true });
      });
    });
  } else if (activeSection === "nav") {
    editorRoot.innerHTML = `
      ${renderLangTabs()}
      ${PAGE_BLOCKS.nav.map((item) => blockTitle(item.label, item.key, "nav")).join("")}
    `;
    bindLangTabs();
  } else {
    editorRoot.innerHTML = renderPageBlocks(activeSection);
    bindLangTabs();
  }
};

const renderNavButtons = () => {
  sectionNav.innerHTML = SECTIONS.map(
    (section) =>
      `<button type="button" data-section="${section.id}" class="${section.id === activeSection ? "active" : ""}">${section.title}</button>`
  ).join("");

  sectionNav.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      collectBlocks();
      activeSection = btn.dataset.section;
      renderNavButtons();
      renderSection({ skipCollect: true });
    });
  });
};

const loadContent = async () => {
  const data = await api("/api/content");
  translations = data.translations;
  programs = Array.isArray(data.programs) ? data.programs : [];
  renderNavButtons();
  renderSection({ skipCollect: true });
};

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.textContent = "";
  try {
    const result = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: loginPassword.value }),
    });
    token = result.token;
    localStorage.setItem(TOKEN_KEY, token);
    showAdmin();
    await loadContent();
  } catch (_error) {
    loginError.textContent = "Սխալ գաղտնաբառ";
  }
});

saveBtn.addEventListener("click", async () => {
  saveStatus.textContent = "Պահպանվում է...";
  saveStatus.className = "status";
  try {
    collectBlocks();
    await api("/api/admin/content", {
      method: "PUT",
      body: JSON.stringify({ translations, programs }),
    });
    saveStatus.textContent = "Պահպանվեց ✅";
    saveStatus.className = "status ok";
  } catch (error) {
    saveStatus.textContent = error.message || "Սխալ";
    saveStatus.className = "status err";
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    await api("/api/admin/logout", { method: "POST" });
  } catch (_error) {}
  token = "";
  localStorage.removeItem(TOKEN_KEY);
  showLogin();
});

const boot = async () => {
  if (!token) {
    showLogin();
    return;
  }
  try {
    showAdmin();
    await loadContent();
  } catch (_error) {
    showLogin();
  }
};

boot();
