const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use((req, res) => res.redirect("/"));

app.listen(PORT, () => {
  console.log(`Portfolio berjalan di http://localhost:${PORT}`);
});
