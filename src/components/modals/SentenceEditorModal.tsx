import React, { useState } from 'react';
import { X, Sparkles, Plus, Trash2, Check } from 'lucide-react';
import { BM_SALIN_THEMES } from '../../data/bmCuratedData';

interface Props {
  initialSentences: string[];
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (sentences: string[]) => void;
}

export const SentenceEditorModal: React.FC<Props> = ({
  initialSentences,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [sentences, setSentences] = useState<string[]>(
    initialSentences.length > 0
      ? initialSentences
      : [
          'Murid-murid beratur dengan tertib di kantin sekolah.',
          'Ali suka membaca buku cerita pada waktu lapang.',
          'Ibu memasak lauk yang sangat enak di dapur.',
          'Kami menjaga kebersihan kawasan sekolah bersama-sama.',
          'Pokok bunga raya itu mekar pada waktu pagi.'
        ]
  );
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [themeInput, setThemeInput] = useState('Aktiviti Sekolah & Nilai Murni');

  if (!isOpen) return null;

  const handleUpdate = (index: number, val: string) => {
    const updated = [...sentences];
    updated[index] = val;
    setSentences(updated);
  };

  const handleAdd = () => {
    if (sentences.length < 5) {
      setSentences([...sentences, '']);
    }
  };

  const handleRemove = (index: number) => {
    if (sentences.length > 1) {
      setSentences(sentences.filter((_, i) => i !== index));
    }
  };

  const handleGenerateAI = async () => {
    setIsGeneratingAI(true);
    try {
      const res = await fetch('/api/generate-sentences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: themeInput, count: 5 }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.sentences) && data.sentences.length > 0) {
          setSentences(data.sentences.slice(0, 5));
          return;
        }
      }
      throw new Error('API unavailable');
    } catch (err) {
      console.warn('API unavailable, falling back to curated sentences:', err);
      // Graceful fallback from curated themes
      const matched = BM_SALIN_THEMES.find(t => 
        t.theme.toLowerCase().includes(themeInput.toLowerCase()) ||
        themeInput.toLowerCase().includes(t.theme.toLowerCase())
      );
      const chosen = matched || BM_SALIN_THEMES[Math.floor(Math.random() * BM_SALIN_THEMES.length)];
      setSentences(chosen.sentences.slice(0, 5));
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleConfirm = () => {
    const valid = sentences.filter(s => s.trim().length > 0);
    if (valid.length === 0) {
      valid.push('Ali suka membaca buku cerita.');
    }
    onConfirm(valid.slice(0, 5));
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl border border-stone-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
          <div>
            <h3 className="font-bold text-base text-stone-900">
              Tetapan Ayat (Salin Ayat)
            </h3>
            <p className="text-xs text-stone-500">
              Tulis ayat sendiri atau jana secara automatik (Maksimum 5 ayat).
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Generator Option Bar */}
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 mb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={themeInput}
            onChange={(e) => setThemeInput(e.target.value)}
            placeholder="Tema ayat (cth: Sekolah, Haiwan, Sahabat)"
            className="flex-1 bg-white border border-amber-300 rounded-lg px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={isGeneratingAI}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition-all active:scale-95 disabled:opacity-50 shrink-0"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAI ? 'Menjana...' : 'Jana Ayat'}</span>
          </button>
        </div>

        {/* Sentence Input List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {sentences.map((s, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-stone-100 font-bold text-xs flex items-center justify-center text-stone-600 shrink-0">
                {idx + 1}
              </span>
              <input
                type="text"
                value={s}
                onChange={(e) => handleUpdate(idx, e.target.value)}
                placeholder={`Masukkan ayat ${idx + 1}...`}
                className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900"
              />
              {sentences.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Padam ayat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Add sentence button if < 5 */}
        {sentences.length < 5 && (
          <button
            type="button"
            onClick={handleAdd}
            className="mt-3 flex items-center justify-center gap-1.5 py-2 border border-dashed border-stone-300 hover:border-stone-400 text-stone-600 font-semibold text-xs rounded-lg hover:bg-stone-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Ayat ({sentences.length}/5)</span>
          </button>
        )}

        {/* Footer Actions */}
        <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-xl transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="flex items-center gap-1.5 px-5 py-2 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow-sm transition-all active:scale-95"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Gunakan Ayat Ini</span>
          </button>
        </div>
      </div>
    </div>
  );
};
