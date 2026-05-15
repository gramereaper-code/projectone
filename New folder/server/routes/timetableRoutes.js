const express = require("express");
const path = require("path");
const { readJson } = require("../utils/fileStore");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
const timetablePath = path.join(__dirname, "..", "data", "timetable.json");

router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const timetable = await readJson(timetablePath, []);
    return res.json(timetable);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
