const fs = require("fs");
const path = "./i18n/translations.json";
const data = JSON.parse(fs.readFileSync(path, "utf8"));

if (!fs.existsSync("./data")) fs.mkdirSync("./data");

const ids = [
  {
    id: "frontend",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
    prefix: "frontend",
    count: 7,
  },
  {
    id: "backend",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
    prefix: "backend",
    count: 6,
  },
  {
    id: "ux",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
    prefix: "ux",
    count: 7,
  },
  {
    id: "game",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
    prefix: "game",
    count: 7,
  },
  {
    id: "smm",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
    prefix: "smm",
    count: 7,
  },
  {
    id: "qa",
    image:
      "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
    prefix: "qa",
    count: 7,
  },
  {
    id: "english",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
    prefix: "eng",
    count: 7,
  },
];

const catalog = ids.map((meta) => {
  const entry = {
    id: meta.id,
    image: meta.image,
    reverse: meta.reverse,
    am: { title: "", text: "", list: [] },
    en: { title: "", text: "", list: [] },
    ru: { title: "", text: "", list: [] },
  };
  for (const lang of ["am", "en", "ru"]) {
    const src = data[lang].programs;
    entry[lang].title = src[`${meta.prefix}Title`];
    entry[lang].text = src[`${meta.prefix}Text`];
    entry[lang].list = [];
    for (let i = 1; i <= meta.count; i++) {
      entry[lang].list.push(src[`${meta.prefix}${i}`]);
    }
  }
  return entry;
});

fs.writeFileSync("./data/programs.json", JSON.stringify(catalog, null, 2), "utf8");

for (const lang of ["am", "en", "ru"]) {
  const p = data[lang].programs;
  data[lang].programs = {
    eyebrow: p.eyebrow,
    title: p.title,
    intro: p.intro,
  };
}

fs.writeFileSync(path, JSON.stringify(data, null, 2), "utf8");
fs.writeFileSync(
  "./data/admin-config.json",
  JSON.stringify({ password: "n2gadmin" }, null, 2),
  "utf8"
);
console.log("migrated", catalog.length);
