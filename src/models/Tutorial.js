import mongoose from 'mongoose';

// YouTube's policy does not allow storing its data for longer than 30 days
const MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

const videoSchema = new mongoose.Schema(
  { title: String, channel: String, thumbnail: String, url: String },
  { _id: false }
);

const tutorialSchema = new mongoose.Schema({
  skill: { type: String, required: true, unique: true },
  videos: [videoSchema],
  createdAt: { type: Date, default: Date.now, expires: MAX_AGE_SECONDS },
});

export default mongoose.model('Tutorial', tutorialSchema);
