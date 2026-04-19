import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import FlashCard from '../components/FlashCard';
import { getDeckCards } from '../api/decks';
import { submitReview } from '../api/review';

export default function StudySession() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ easy: 0, good: 0, hard: 0, forgot: 0 });

  useEffect(() => {
    getDeckCards(deckId)
      .then(res => {
        setCards(res.data);
      })
      .finally(() => setLoading(false));
  }, [deckId]);

  const handleRate = async (rating) => {
    const card = cards[current];

    // Update stats
    if (rating === 5) setStats(s => ({ ...s, easy: s.easy + 1 }));
    else if (rating === 3) setStats(s => ({ ...s, good: s.good + 1 }));
    else if (rating === 2) setStats(s => ({ ...s, hard: s.hard + 1 }));
    else setStats(s => ({ ...s, forgot: s.forgot + 1 }));

    try {
      await submitReview(card.id, rating);
    } catch (err) {
      toast.error('Failed to save progress');
    }

    if (current + 1 >= cards.length) {
      setDone(true);
    } else {
      setCurrent(current + 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen bg-[#0f0f13]">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 py-16 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <Trophy size={64} className="text-yellow-400 mx-auto mb-4" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-2">Session Complete!</h2>
          <p className="text-gray-400 mb-8">You reviewed all {cards.length} cards</p>

          <div className="grid grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Easy', value: stats.easy, color: 'text-green-400' },
              { label: 'Good', value: stats.good, color: 'text-yellow-400' },
              { label: 'Hard', value: stats.hard, color: 'text-orange-400' },
              { label: 'Forgot', value: stats.forgot, color: 'text-red-400' },
            ].map(s => (
              <div key={s.label} className="bg-[#1e1e2e] rounded-xl p-4 border border-[#2a2a3e]">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-gray-400 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate(`/deck/${deckId}`)}
              className="px-6 py-3 border border-[#2a2a3e] text-gray-300 rounded-xl hover:border-indigo-500 transition"
            >
              View Deck
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition font-medium"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f13]">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-8">

        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(`/deck/${deckId}`)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Exit
          </button>
          <div className="text-right">
            <p className="text-gray-400 text-sm">{current + 1} / {cards.length}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-[#1e1e2e] rounded-full h-1.5 mb-8">
          <div
            className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${((current) / cards.length) * 100}%` }}
          />
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.2 }}
          >
            <FlashCard card={cards[current]} onRate={handleRate} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}