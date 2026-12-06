require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve index.html, styles.css and app.js directly from the repository root.
app.use(express.static(__dirname, { extensions: ["html"] }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, modelSource: "Open-Meteo", measuredSource: "inactive" });
});

// No API key or account is required. Actual station measurements remain
// intentionally inactive until a trustworthy keyless source is integrated.
app.get("/api/openaq/nearby", (_req, res) => {
  res.status(410).json({
    error: "منبع OpenAQ از این نسخه حذف شده است.",
    measuredData: false
  });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.listen(PORT, () => console.log(`Atashi Bebin is running on http://localhost:${PORT}`));
