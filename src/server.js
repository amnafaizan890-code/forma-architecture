const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const path = require("path");
const { port, mongoUri, jwtSecret, clientOrigin } = require("./config");

if (!mongoUri || !jwtSecret || jwtSecret.length < 32) {
  console.error("Set MONGODB_URI and a JWT_SECRET of at least 32 characters in .env");
  process.exit(1);
}

const app = express();
app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: clientOrigin === "*" ? true : clientOrigin }));
app.use(compression());
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "FORMA Buildings API" }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/enquiries", require("./routes/enquiries"));

const publicDir = path.join(__dirname, "..", "public");
app.use(express.static(publicDir));
app.get("*", (req, res) => res.sendFile(path.join(publicDir, "index.html")));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "ValidationError" || err.name === "CastError") return res.status(400).json({ message: err.message });
  res.status(500).json({ message: "Something went wrong. Please try again." });
});

mongoose.connect(mongoUri)
  .then(() => app.listen(port, () => console.log(`FORMA server running at http://localhost:${port}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
