const fs = require("fs");
const path = require("path");

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith(".html") && f.toLowerCase() !== "admin-realestate.html");
let updated = 0;

for (const file of files) {
  const full = path.join(dir, file);
  let html = fs.readFileSync(full, "utf8");
  let changed = false;

  if (html.includes('rel="noopener noreferrer">Contact</a><div>')) {
    html = html.replace('rel="noopener noreferrer">Contact</a><div>', 'rel="noopener noreferrer">Contact</a></div>');
    changed = true;
  }

  if (!html.includes("realestate-app.js")) {
    const tag = '\n<script src="realestate-app.js"></script>\n';
    html = html.includes("</body>") ? html.replace("</body>", tag + "</body>") : html + tag;
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(full, html, "utf8");
    updated++;
    console.log("Connected:", file);
  }
}

console.log(`\nDONE! Connected ${updated} HTML pages to the Zameen.com-style Backend.`);
