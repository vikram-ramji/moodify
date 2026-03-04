const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
  url: {
    type: String,
    required: [true, "URL is required"],
  },
  posterUrl: {
    type: String,
    required: [true, "Poster URL is required"],
  },
  title: {
    type: String,
    required: [true, "Title is required"],
  },
  mood: {
    type: String,
    enum: {
      values: ["happy", "sad", "surprised", "neutral"],
      message: "Mood must be one of: happy, sad, surprised, neutral",
    },
  },
});

const songModel = mongoose.model("songs", songSchema);

module.exports = songModel;
