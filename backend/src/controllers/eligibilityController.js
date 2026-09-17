import EligibilityResult from '../models/EligibilityResult.js';
import { ragService } from '../services/ragService.js';

export const checkEligibility = async (req, res, next) => {
  try {
    const income = req.body.income;
    const girlAge = req.body.girlAge || req.body.girl_age;
    const educationLevel = req.body.educationLevel || req.body.education_level;
    const language = req.body.language || 'English';

    if (!income || !girlAge || !educationLevel) {
      return res.status(400).json({
        success: false,
        message: 'Please provide income, girlAge (or girl_age), and educationLevel (or education_level)',
      });
    }

    const ragResult = await ragService.checkEligibility(income, girlAge, educationLevel, language);

    await EligibilityResult.create({
      userId: req.user._id,
      income,
      girlAge,
      educationLevel,
      result: ragResult.answer,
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
