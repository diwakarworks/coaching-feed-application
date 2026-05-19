const mongoose = require("mongoose");

const feedSchema = new mongoose.Schema(
  {
    author: String,
    content: String,
  },
  {
    timestamps: true,
  }
);
const Feed = mongoose.model("Feed", feedSchema);

module.exports = Feed;