const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 40, default: "" },
  subject: { type: String, trim: true, maxlength: 150, default: "Website enquiry" },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: { type: String, enum: ["new", "read", "replied", "archived"], default: "new" }
}, { timestamps: true });

module.exports = mongoose.model("Enquiry", enquirySchema);
