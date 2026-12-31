// Menyalin public/ ke dist/ untuk GitHub Pages
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "dist");
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(__dirname, "public"), OUT, { recursive: true });
// GitHub Pages: jangan proses dengan Jekyll
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log("Build selesai: dist/index.html");
