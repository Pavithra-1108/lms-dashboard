const router = require("express").Router();
const Course = require("../models/Course");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {
  const course = new Course(req.body);
  await course.save();
  res.json(course);
});

router.get("/", auth, async (req, res) => {
  res.json(await Course.find());
});

module.exports = router;
