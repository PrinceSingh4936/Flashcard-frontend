import api from './axios';

export const getDecks = () => api.get('/api/decks');
export const searchDecks = (q) => api.get(`/api/decks/search?q=${q}`);
export const getDeckCards = (deckId) => api.get(`/api/decks/${deckId}/cards`);
export const uploadDeck = (formData) => api.post('/api/decks', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});