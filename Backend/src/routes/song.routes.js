const express = require("express");
const upload = require("../middlewares/upload.middleware");
const songController = require("../controllers/song.controller");

const router = express.Router();

/**
 * @route POST /api/songs/
 * @desc Add a new song to the database
 * @access Private
 */
router.post("/", upload.single("song"), songController.uploadSong);

/**
 * @route GET /api/songs/
 * @desc Get a song based on the mood
 * @access Private
 */
router.get("/", songController.getSong);

module.exports = router;
