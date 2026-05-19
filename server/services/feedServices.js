const Feed = require("../models/Feed");
const redis = require("../config/redis");

const getFeedsService = async () => {
  const cachedFeeds = await redis.get("feeds");

  if (cachedFeeds) {
    return JSON.parse(cachedFeeds);
  }

  const feeds = await Feed.find().sort({
    createdAt: -1,
  });

  await redis.set(
    "feeds",
    JSON.stringify(feeds),
    "EX",
    60
  );

  return feeds;
};

 const createFeedService = async (
  data,
  io
) => {
  const feed = await Feed.create(data);

  await redis.del("feeds");

  io.emit("new_feed", feed);

  return feed;
};

module.exports = {
  getFeedsService,
  createFeedService,
}; 