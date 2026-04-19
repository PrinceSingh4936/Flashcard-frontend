import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadDeck } from '../api/decks';

export default function UploadModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({ title: '', subject: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { toast.error('Please select a PDF'); return; }

    setLoading(true);
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('subject', form.subject);
    formData.append('file', file);

    try {
      await uploadDeck(formData);
      toast.success('Deck created! Cards are ready.');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error('Upload failed. Try a smaller PDF.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-[#1e1e2e] rounded-2xl p-6 w-full max-w-md border border-[#2a2a3e]"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-semibold text-lg">Upload PDF</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Deck title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full bg-[#0f0f13] border border-[#2a2a3e] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition"
                placeholder="e.g. Quadratic Equations"
                required
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Subject (optional)</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-[#0f0f13] border border-[#2a2a3e] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition"
                placeholder="e.g. Mathematics"
              />
            </div>

            {/* File drop zone */}
            <div
              onClick={() => fileRef.current.click()}
              className="border-2 border-dashed border-[#2a2a3e] hover:border-indigo-500 rounded-xl p-6 text-center cursor-pointer transition"
            >
              <input
                ref={fileRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
              {file ? (
                <div className="flex items-center justify-center gap-2 text-indigo-400">
                  <FileText size={20} />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
              ) : (
                <div className="text-gray-500">
                  <Upload size={24} className="mx-auto mb-2" />
                  <p className="text-sm">Click to select PDF</p>
                  <p className="text-xs mt-1">Max 20MB, first 30 pages processed</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating cards...
                </span>
              ) : 'Create Deck'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}