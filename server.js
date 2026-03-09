const express = require("express");
const cors = require("cors");
require("dotenv").config();

const repoRoutes = require("./src/routes/repoRoutes");

const app = express();

// Middleware FIRST
app.use(express.json());
app.use(cors());

// Routes AFTER middleware
app.use("/api/repo", repoRoutes);

app.get("/", (req, res) => {
  res.send("AI Codebase Explainer Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});