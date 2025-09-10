const express = require("express");
const router = express.Router();
const {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
} = require("../controller/universityAnnouncements.controller");

const { userAuth } = require("../middleware/auth.middleware");


router.get("/", getAnnouncements);
router.get("/:id", getAnnouncementById);
router.post("/", userAuth, createAnnouncement);
router.put("/:id", userAuth, updateAnnouncement);
router.delete("/:id", userAuth, deleteAnnouncement);

module.exports = router;
