import axios from 'axios';

const getRagBaseUrl = () => process.env.RAG_SERVICE_URL || 'http://localhost:8001';

export const ragService = {
  async query(question, language = 'English') {
    const baseUrl = getRagBaseUrl();
    try {
      const response = await axios.post(
        `${baseUrl}/query`,
        { question, language },
        { timeout: 60000 }
      );
      return response.data;
    } catch (error) {
      if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
        throw new Error('Python RAG service is currently unavailable. Please ensure rag-service is running on port 8001.');
      }
      const message = error.response?.data?.detail || error.message || 'Failed to process query in RAG engine';
      throw new Error(message);
    }
  },

  async checkEligibility(income, girlAge, educationLevel, language = 'English') {
    const baseUrl = getRagBaseUrl();
    try {
      const response = await axios.post(
        `${baseUrl}/eligibility-check`,
        {
          income,
          girl_age: girlAge,
          education_level: educationLevel,
          language,
        },
        { timeout: 60000 }
      );
      return response.data;
    } catch (error) {
      if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
        throw new Error('Python RAG service is currently unavailable. Please ensure rag-service is running on port 8001.');
      }
      const message = error.response?.data?.detail || error.message || 'Failed to check eligibility in RAG engine';
      throw new Error(message);
    }
  },

  async checkMarksheet({ class_level, percentage, board, stream, income, state, language = 'English' }) {
    const baseUrl = getRagBaseUrl();
    try {
      const response = await axios.post(
        `${baseUrl}/marksheet-check`,
        { class_level, percentage, board, stream, income, state, language },
        { timeout: 60000 }
      );
      return response.data;
    } catch (error) {
      if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
        throw new Error('Python RAG service is currently unavailable. Please ensure rag-service is running on port 8001.');
      }
      const message = error.response?.data?.detail || error.message || 'Failed to check marksheet scholarships in RAG engine';
      throw new Error(message);
    }
  },
};
