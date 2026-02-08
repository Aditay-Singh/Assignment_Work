const express = require("express");
const jijiRoutes = require("./routes/jijiRoutes");

const app = express();

app.use(express.json());
app.use("/api", jijiRoutes);

app.get("/", (req, res) => {
  res.send("Learn with Jiji Backend is running");
});

module.exports = app;
