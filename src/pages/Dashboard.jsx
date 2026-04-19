import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Flame, Brain } from 'lucide-react';
import Navbar from '../components/Navbar';
import DeckCard from '../components/DeckCard';
import UploadModal from '../components/UploadModal';
import { getDecks, searchDecks } from '../api/decks';
import { getDueCards } from '../api/review';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [decks, setDecks] = useState([]);
  const [dueCount, setDueCount] = useState(0);
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [decksRes, dueRes] = await Promise.all([getDecks(), getDueCards()]);
      setDecks(decksRes.data);
      setDueCount(dueRes.data.length);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.trim()) {
        const res = await searchDecks(search);
        setDecks(res.data);
      } else {
        fetchData();
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="min-h-screen bg-[#0f0f13]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Good day, {user?.name} 👋
            </h1>
            <p className="text-gray-400 mt-1 text-sm">
              {dueCount > 0
                ? `You have ${dueCount} cards due for review`
                : 'All caught up! Upload a PDF to start learning'}
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-medium transition"
          >
            <Plus size={18} />
            New Deck
          </button>
        </div>

        {/* Stats bar */}
        {dueCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 mb-6 flex items-center gap-3"
          >
            <Flame size={20} className="text-orange-400" />
            <div>
              <p className="text-white font-medium text-sm">
                {dueCount} cards ready for review
              </p>
              <p className="text-orange-300 text-xs">Keep your streak going!</p>
            </div>
          </motion.div>
        )}

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search decks..."
            className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        {/* Decks grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : decks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Brain size={48} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-gray-400 font-medium">No decks yet</h3>
            <p className="text-gray-600 text-sm mt-1">Upload a PDF to create your first deck</p>
            <button
              onClick={() => setShowUpload(true)}
              className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition"
            >
              Upload PDF
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck, i) => (
              <motion.div
                key={deck.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <DeckCard deck={deck} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onSuccess={fetchData}
        />
      )}
    </div>
  );
}