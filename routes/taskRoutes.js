const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
router.post("/add", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json({ message: "Task Added" });
});
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});
router.put("/:id", async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Task Updated" });
});
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task Deleted" });
});
module.exports = router;