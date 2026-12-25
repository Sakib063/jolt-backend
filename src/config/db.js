import mongoose from 'mongoose';

// Stops query operators such as { "$gt": "" } being injected through request data
mongoose.set('sanitizeFilter', true);

export const connectDB = (uri) => mongoose.connect(uri);
