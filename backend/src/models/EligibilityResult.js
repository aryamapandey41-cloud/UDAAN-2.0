import mongoose from 'mongoose';

const eligibilityResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    income: {
      type: String,
      required: true,
    },
    girlAge: {
      type: String,
      required: true,
    },
    educationLevel: {
      type: String,
      required: true,
    },
    result: {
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

eligibilityResultSchema.index({ createdAt: -1 });

const EligibilityResult = mongoose.model('EligibilityResult', eligibilityResultSchema);
export default EligibilityResult;
