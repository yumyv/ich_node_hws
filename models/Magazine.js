import mongoose from 'mongoose';

const magazineSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  issueNumber: {
    type: Number,
    required: true,
    min: 1,
    validate: Number.isInteger,
  },
  publisher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Publisher',
    required: true,
  },
});

export default mongoose.model('Magazine', magazineSchema);
