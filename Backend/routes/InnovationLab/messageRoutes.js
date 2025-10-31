const express = require("express");
const { addNote, getMessages, markAsSeen, getUnreadCount } = require("../../controllers/AhanaInnovationLab/messageController");

const router = express.Router();

router.post("/addNote", addNote);
router.get("/getMessages", getMessages);
router.post("/markAsSeen", markAsSeen);
router.get("/unreadCount", getUnreadCount);

module.exports = router;