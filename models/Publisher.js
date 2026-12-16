import mongoose from 'mongoose';

const publisherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
});

export default mongoose.model('Publisher', publisherSchema);
