import mongoose from 'mongoose';

const queryHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    sources: {
      type: [String],
      default: [],
    },
    language: {
      type: String,
      default: 'English',
    },
  },
  {
    timestamps: true,
  }
);

queryHistorySchema.index({ createdAt: -1 });

const QueryHistory = mongoose.model('QueryHistory', queryHistorySchema);
export default QueryHistory;
