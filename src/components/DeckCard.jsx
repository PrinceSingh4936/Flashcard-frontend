import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Flame, CheckCircle } from 'lucide-react';

export default function DeckCard({ deck }) {
  const navigate = useNavigate();
  const masteryPercent = deck.cardCount > 0
    ? Math.round((deck.masteredCount / deck.cardCount) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#1e1e2e] border border-[#2a2a3e] rounded-2xl p-5 cursor-pointer hover:border-indigo-500 transition-all duration-200"
      onClick={() => navigate(`/deck/${deck.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold text-lg leading-tight">{deck.title}</h3>
          {deck.subject && (
            <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full mt-1 inline-block">
              {deck.subject}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 text-orange-400">
          <BookOpen size={16} />
          <span className="text-sm font-medium">{deck.cardCount}</span>
        </div>
      </div>

      {/* Mastery bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Mastery</span>
          <span>{masteryPercent}%</span>
        </div>
        <div className="w-full bg-[#0f0f13] rounded-full h-1.5">
          <div
            className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${masteryPercent}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1 text-green-400">
          <CheckCircle size={13} />
          <span>{deck.masteredCount} mastered</span>
        </div>
        {deck.dueCount > 0 && (
          <div className="flex items-center gap-1 text-orange-400">
            <Flame size={13} />
            <span>{deck.dueCount} due</span>
          </div>
        )}
        {deck.shakyCount > 0 && (
          <span className="text-yellow-400">{deck.shakyCount} shaky</span>
        )}
      </div>
    </motion.div>
  );
}