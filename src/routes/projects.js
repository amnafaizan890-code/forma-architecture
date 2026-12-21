const router = require("express").Router();
const Project = require("../models/Project");
const requireAdmin = require("../middleware/auth");

router.get("/", async (req, res, next) => {
  try { res.json(await Project.find().sort({ featured: -1, createdAt: -1 })); } catch (e) { next(e); }
});
router.post("/", requireAdmin, async (req, res, next) => {
  try { res.status(201).json(await Project.create(req.body)); } catch (e) { next(e); }
});
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const item = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Project not found." });
    res.json(item);
  } catch (e) { next(e); }
});
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const item = await Project.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Project not found." });
    res.json({ message: "Project deleted." });
  } catch (e) { next(e); }
});
module.exports = router;
