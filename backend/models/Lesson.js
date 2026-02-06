const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Lesson",
  new mongoose.Schema({
    title: String,
    status: { type: String, default: "pending" },
    courseId: String
  })
);
