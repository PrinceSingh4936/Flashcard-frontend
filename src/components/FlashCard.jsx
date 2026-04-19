import { useState } from 'react';
import { motion } from 'framer-motion';

const typeColors = {
  DEFINITION: 'bg-blue-500/10 text-blue-400',
  CONCEPT: 'bg-purple-500/10 text-purple-400',
  EXAMPLE: 'bg-green-500/10 text-green-400',
  EDGE_CASE: 'bg-red-500/10 text-red-400',
  RELATIONSHIP: 'bg-yellow-500/10 text-yellow-400',
};

export default function FlashCard({ card, onRate }) {
  const [flipped, setFlipped] = useState(false);

  const handleRate = (rating) => {
    setFlipped(false);
    setTimeout(() => onRate(rating), 300);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Card type badge */}
      <div className="flex justify-center mb-4">
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${typeColors[card.cardType] || typeColors.CONCEPT}`}>
          {card.cardType}
        </span>
      </div>

      {/* Flip card */}
      <div
        className="card-flip w-full cursor-pointer"
        style={{ height: '280px' }}
        onClick={() => setFlipped(!flipped)}
      >
        <div className={`card-inner w-full h-full ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="card-front w-full h-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-2xl p-8 flex flex-col items-center justify-center">
            <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Question</p>
            <p className="text-white text-xl text-center font-medium leading-relaxed">
              {card.front}
            </p>
            <p className="text-gray-600 text-xs mt-6">Click to reveal answer</p>
          </div>

          {/* Back */}
          <div className="card-back w-full h-full bg-indigo-900/30 border border-indigo-500/30 rounded-2xl p-8 flex flex-col items-center justify-center">
            <p className="text-xs text-indigo-400 mb-4 uppercase tracking-widest">Answer</p>
            <p className="text-white text-lg text-center leading-relaxed">
              {card.back}
            </p>
          </div>
        </div>
      </div>

      {/* Rating buttons — only show when flipped */}
      {flipped && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <p className="text-center text-gray-400 text-sm mb-3">How well did you know this?</p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Forgot', rating: 0, color: 'bg-red-500/20 hover:bg-red-500/40 text-red-400 border-red-500/30' },
              { label: 'Hard', rating: 2, color: 'bg-orange-500/20 hover:bg-orange-500/40 text-orange-400 border-orange-500/30' },
              { label: 'Good', rating: 3, color: 'bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-400 border-yellow-500/30' },
              { label: 'Easy', rating: 5, color: 'bg-green-500/20 hover:bg-green-500/40 text-green-400 border-green-500/30' },
            ].map(({ label, rating, color }) => (
              <button
                key={rating}
                onClick={() => handleRate(rating)}
                className={`border rounded-xl py-3 text-sm font-medium transition ${color}`}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}