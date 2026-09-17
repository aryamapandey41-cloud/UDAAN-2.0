import QueryHistory from '../models/QueryHistory.js';
import { ragService } from '../services/ragService.js';

export const querySchemes = async (req, res, next) => {
  try {
    const { question, language = 'English' } = req.body;

    const ragResult = await ragService.query(question, language);

    await QueryHistory.create({
      userId: req.user._id,
      question,
      answer: ragResult.answer,
      sources: ragResult.sources || [],
      language,
    });

    return res.status(200).json({
      answer: ragResult.answer,
      sources: ragResult.sources || [],
    });
  } catch (error) {
    next(error);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const history = await QueryHistory.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json(history);
  } catch (error) {
    next(error);
  }
};
