import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import { getDeckCards } from '../api/decks';

const masteryColors = {
  NEW: 'bg-gray-500/20 text-gray-400',
  LEARNING: 'bg-blue-500/20 text-blue-400',
  STRONG: 'bg-yellow-500/20 text-yellow-400',
  MASTERED: 'bg-green-500/20 text-green-400',
  SHAKY: 'bg-red-500/20 text-red-400',
};

export default function DeckDetail() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDeckCards(deckId)
      .then(res => setCards(res.data))
      .finally(() => setLoading(false));
  }, [deckId]);

  return (
    <div className="min-h-screen bg-[#0f0f13]">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">

        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <button
            onClick={() => navigate(`/study/${deckId}`)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition"
          >
            <Play size={16} />
            Study Now
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <p className="text-gray-400 text-sm mb-6">{cards.length} cards</p>
            <div className="space-y-3">
              {cards.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{card.front}</p>
                      <p className="text-gray-400 text-sm mt-1">{card.back}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${masteryColors[card.masteryLabel] || masteryColors.NEW}`}>
                      {card.masteryLabel}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}