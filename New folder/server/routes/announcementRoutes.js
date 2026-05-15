const express = require("express");
const path = require("path");
const { readJson, writeJson } = require("../utils/fileStore");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();
const announcementsPath = path.join(__dirname, "..", "data", "announcements.json");

router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const announcements = await readJson(announcementsPath, []);
    const sortedAnnouncements = announcements.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return res.json(sortedAnnouncements);
  } catch (error) {
    return next(error);
  }
});

router.post("/", authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { title, body, category, priority } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: "Title and body are required" });
    }

    const announcements = await readJson(announcementsPath, []);
    const announcement = {
      id: Date.now().toString(),
      title: title.trim(),
      body: body.trim(),
      category: category || "General",
      priority: priority || "Normal",
      author: req.user.name,
      createdAt: new Date().toISOString(),
    };

    announcements.unshift(announcement);
    await writeJson(announcementsPath, announcements);

    return res.status(201).json(announcement);
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, body, category, priority } = req.body;
    const announcements = await readJson(announcementsPath, []);
    const index = announcements.findIndex((announcement) => announcement.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    announcements[index] = {
      ...announcements[index],
      title: title !== undefined ? title.trim() : announcements[index].title,
      body: body !== undefined ? body.trim() : announcements[index].body,
      category: category !== undefined ? category : announcements[index].category,
      priority: priority !== undefined ? priority : announcements[index].priority,
      updatedAt: new Date().toISOString(),
    };

    await writeJson(announcementsPath, announcements);
    return res.json(announcements[index]);
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const announcements = await readJson(announcementsPath, []);
    const filteredAnnouncements = announcements.filter((announcement) => announcement.id !== id);

    if (filteredAnnouncements.length === announcements.length) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    await writeJson(announcementsPath, filteredAnnouncements);
    return res.json({ message: "Announcement deleted" });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
