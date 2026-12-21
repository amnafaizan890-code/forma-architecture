const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  location: { type: String, trim: true, maxlength: 120, default: "" },
  year: { type: String, trim: true, maxlength: 20, default: "" },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  imageUrl: { type: String, required: true, trim: true },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
