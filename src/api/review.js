import api from './axios';

export const getDueCards = () => api.get('/api/review/due');
export const submitReview = (cardId, rating) =>
  api.post('/api/review', { cardId, rating });