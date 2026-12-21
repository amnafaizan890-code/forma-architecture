const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const Admin = require("../models/Admin");
const { jwtSecret, jwtExpiresIn } = require("../config");

const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false });

router.post("/login", loginLimit, async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const admin = await Admin.findOne({ email }).select("+passwordHash");
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      return res.status(401).json({ message: "Incorrect email or password." });
    }
    const token = jwt.sign({ sub: admin._id.toString(), email: admin.email, role: "admin" }, jwtSecret, { expiresIn: jwtExpiresIn });
    res.json({ token, admin: { email: admin.email } });
  } catch (err) { next(err); }
});

module.exports = router;
