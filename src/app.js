const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.json({ id: id, name: "user-" + id });
});

app.listen(3000);
