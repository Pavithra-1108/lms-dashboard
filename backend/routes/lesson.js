const router = require("express").Router();
const Lesson = require("../models/Lesson");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {
  const lesson = new Lesson(req.body);
  await lesson.save();
  res.json(lesson);
});

router.get("/", auth, async (req, res) => {
  res.json(await Lesson.find());
});

router.put("/:id", auth, async (req, res) => {
  await Lesson.findByIdAndUpdate(req.params.id, req.body);
  res.json("Lesson Updated");
});

module.exports = router;
