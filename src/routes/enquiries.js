const router = require("express").Router();
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
const Enquiry = require("../models/Enquiry");
const requireAdmin = require("../middleware/auth");

const publicLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false });

function mailer() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || "true") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

router.post("/", publicLimit, async (req, res, next) => {
  try {
    const { name, email, phone = "", subject = "Website enquiry", message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: "Name, email and message are required." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) return res.status(400).json({ message: "Please enter a valid email." });
    const enquiry = await Enquiry.create({ name, email, phone, subject, message });
    const transport = mailer();
    let emailSent = false;
    if (transport && process.env.MAIL_TO) {
      try {
        await transport.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: process.env.MAIL_TO,
          replyTo: email,
          subject: `FORMA website enquiry: ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
        });
        emailSent = true;
      } catch (mailError) {
        console.error("Email delivery failed:", mailError.message);
      }
    }
    res.status(201).json({ message: "Thank you. Your enquiry has been received.", enquiryId: enquiry._id, emailSent });
  } catch (e) { next(e); }
});

router.get("/", requireAdmin, async (req, res, next) => {
  try { res.json(await Enquiry.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
});
router.patch("/:id", requireAdmin, async (req, res, next) => {
  try {
    const allowed = ["new", "read", "replied", "archived"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid status." });
    const item = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!item) return res.status(404).json({ message: "Enquiry not found." });
    res.json(item);
  } catch (e) { next(e); }
});
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const item = await Enquiry.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Enquiry not found." });
    res.json({ message: "Enquiry deleted." });
  } catch (e) { next(e); }
});
module.exports = router;
