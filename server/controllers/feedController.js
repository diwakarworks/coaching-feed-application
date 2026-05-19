const {
  getFeedsService,
  createFeedService,
} = require("../services/feedServices");

const logger = require("../utils/logger");

const getFeeds = async (req, res) => {
  try {
    const feeds = await getFeedsService();

    res.status(200).json({
      success: true,
      data: feeds,
    });
  } catch (error) {
    logger.error(
      `Error fetching feeds: ${
        error.details?.message || error.message
      }`
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createFeed = async (req, res) => {
  try {
    const { author, content } = req.body;

    const io = req.app.get("io");

    const feed = await createFeedService(
      {
        author,
        content,
      },
      io
    );

    logger.info("Feed created successfully");

    res.status(201).json({
      success: true,
      data: feed,
    });
  } catch (error) {
    logger.error(
      `Error creating feed: ${
        error.details?.message || error.message
      }`
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getFeeds,
  createFeed,
};