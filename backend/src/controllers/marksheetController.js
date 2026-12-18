import { ragService } from '../services/ragService.js';

export const checkMarksheet = async (req, res, next) => {
  try {
    const { classLevel, percentage, board, stream, income, state, language } = req.body;

    if (!classLevel || percentage === undefined || percentage === null) {
      return res.status(400).json({
        success: false,
        message: 'Please provide classLevel (10th or 12th) and percentage.',
      });
    }

    const pct = parseFloat(percentage);
    if (isNaN(pct) || pct < 0 || pct > 100) {
      return res.status(400).json({
        success: false,
        message: 'percentage must be a number between 0 and 100.',
      });
    }

    const result = await ragService.checkMarksheet({
      class_level: classLevel,
      percentage: pct,
      board: board || 'CBSE',
      stream: stream || null,
      income: income || null,
      state: state || null,
      language: language || 'English',
    });

    return res.status(200).json({
      answer: result.answer,
      sources: result.sources || [],
    });
  } catch (error) {
    next(error);
  }
};
