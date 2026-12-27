import mongoose from 'mongoose';

// One document per day, so nothing about the person downloading is stored
const downloadCountSchema = new mongoose.Schema({
  _id: String, // YYYY-MM-DD, in UTC
  count: { type: Number, default: 0 },
});

export default mongoose.model('DownloadCount', downloadCountSchema);
