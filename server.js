const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const TRANSLATIONS_PATH = path.join(ROOT, "i18n", "translations.json");
const PROGRAMS_PATH = path.join(ROOT, "data", "programs.json");
const CONFIG_PATH = path.join(ROOT, "data", "admin-config.json");

const sessions = new Set();

app.use(express.json({ limit: "5mb" }));

const pageRoutes = {
  "/": "index.html",
  "/home": "index.html",
  "/about": "about.html",
  "/programs": "programs.html",
  "/admissions": "admissions.html",
  "/contact": "contact.html",
  "/admin": "admin/index.html",
};

Object.entries(pageRoutes).forEach(([route, fileName]) => {
  app.get(route, (_req, res) => {
    res.sendFile(path.join(ROOT, fileName));
  });
});

app.use(express.static(ROOT));

const readJson = (filePath, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    return fallback;
  }
};

const writeJson = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
};

const getConfig = () => readJson(CONFIG_PATH, { password: "n2gadmin" });

const requireAuth = (req, res, next) => {
  const token = req.headers["x-admin-token"];
  if (!token || !sessions.has(token)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

app.post("/api/admin/login", (req, res) => {
  const { password } = req.body || {};
  const config = getConfig();
  if (!password || password !== config.password) {
    return res.status(401).json({ error: "Wrong password" });
  }
  const token = crypto.randomBytes(24).toString("hex");
  sessions.add(token);
  res.json({ token });
});

app.post("/api/admin/logout", requireAuth, (req, res) => {
  sessions.delete(req.headers["x-admin-token"]);
  res.json({ ok: true });
});

app.get("/api/content", (_req, res) => {
  res.json({
    translations: readJson(TRANSLATIONS_PATH, {}),
    programs: readJson(PROGRAMS_PATH, []),
  });
});

app.put("/api/admin/content", requireAuth, (req, res) => {
  const { translations, programs } = req.body || {};
  if (!translations || typeof translations !== "object") {
    return res.status(400).json({ error: "translations required" });
  }
  if (!Array.isArray(programs)) {
    return res.status(400).json({ error: "programs must be an array" });
  }

  writeJson(TRANSLATIONS_PATH, translations);
  writeJson(PROGRAMS_PATH, programs);
  res.json({ ok: true });
});

module.exports = app;

const start = () => {
  const HOST = process.env.HOST || "0.0.0.0";
  app.listen(PORT, HOST, () => {
    console.log(`N2G Brains running at http://${HOST}:${PORT}`);
    console.log(`Admin panel: http://${HOST}:${PORT}/admin`);
  });
};

// Local / VPS: run directly. cPanel Passenger: just exports `app`.
if (typeof PhusionPassenger !== "undefined") {
  PhusionPassenger.configure({ autoInstall: false });
  app.listen("passenger");
} else if (require.main === module) {
  start();
}
