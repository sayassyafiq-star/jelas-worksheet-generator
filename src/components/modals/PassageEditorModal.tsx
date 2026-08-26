import React, { useState } from 'react';
import { X, Sparkles, Check, BookOpen, HelpCircle } from 'lucide-react';
import { BMBacaItem } from '../../types';
import { BM_READING_PASSAGES } from '../../data/bmCuratedData';

interface Props {
  initialData?: BMBacaItem;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (passageData: BMBacaItem) => void;
}

export const PassageEditorModal: React.FC<Props> = ({
  initialData,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [topicInput, setTopicInput] = useState('Hobi Membaca Buku');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [title, setTitle] = useState(
    initialData?.title || 'Hobi Membaca Buku Faizal'
  );
  const [story, setStory] = useState(
    initialData?.story ||
      `Faizal mempunyai hobi membaca buku cerita pada masa lapang. Dia sering meminjam buku dari perpustakaan sekolah pada setiap hari Rabu.\n\nBuku kegemaran Faizal ialah kisah pengembaraan haiwan. Amalan membaca ini membantunya menambah kosa kata dan menulis karangan dengan lebih baik.`
  );
  const [questions, setQuestions] = useState<
    { id: string; question: string; sampleAnswer?: string }[]
  >(
    initialData?.questions && initialData.questions.length === 5
      ? initialData.questions
      : [
          {
            id: 'q1',
            question: 'Apakah hobi Faizal pada masa lapang?',
            sampleAnswer: 'Membaca buku cerita.',
          },
          {
            id: 'q2',
            question: 'Bilakah Faizal sering meminjam buku dari perpustakaan sekolah?',
            sampleAnswer: 'Pada setiap hari Rabu.',
          },
          {
            id: 'q3',
            question: 'Apakah jenis buku kegemaran Faizal?',
            sampleAnswer: 'Kisah pengembaraan haiwan.',
          },
          {
            id: 'q4',
            question: 'Bagaimanakah amalan membaca membantu Faizal dalam pelajarannya?',
            sampleAnswer: 'Membantunya menambah kosa kata dan menulis karangan dengan baik.',
          },
          {
            id: 'q5',
            question: 'Mengapakah kita digalakkan mengamalkan hobi berfaedah?',
            sampleAnswer: 'Untuk mengisi masa lapang dengan aktiviti yang memberi manfaat.',
          },
        ]
  );
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleQuestionChange = (index: number, val: string) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], question: val };
    setQuestions(updated);
  };

  const handleGenerateAI = async () => {
    if (!topicInput.trim()) {
      setErrorMsg('Sila masukkan topik atau idea petikan.');
      return;
    }
    setErrorMsg('');
    setIsGeneratingAI(true);

    try {
      const res = await fetch('/api/generate-passage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topicInput.trim() }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.passage) {
          setTitle(data.passage.title || 'Petikan Pemahaman');
          setStory(data.passage.story || '');
          if (Array.isArray(data.passage.questions) && data.passage.questions.length > 0) {
            // Ensure exactly 5 questions
            const rawQuestions = data.passage.questions.slice(0, 5);
            while (rawQuestions.length < 5) {
              rawQuestions.push({
                id: `q${rawQuestions.length + 1}`,
                question: 'Apakah pengajaran daripada petikan ini?',
                sampleAnswer: 'Kita mestilah mengamalkan sikap yang baik.',
              });
            }
            setQuestions(rawQuestions);
          }
          return;
        }
      }
      throw new Error('API unavailable');
    } catch (err) {
      console.warn('API unavailable, falling back to curated passage:', err);
      // Graceful fallback from curated passages
      const randomPassage = BM_READING_PASSAGES[Math.floor(Math.random() * BM_READING_PASSAGES.length)];
      setTitle(randomPassage.title);
      setStory(randomPassage.story);
      setQuestions(randomPassage.questions.map(q => ({
        id: q.id,
        question: q.question,
        sampleAnswer: q.sampleAnswer,
      })));
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleConfirm = () => {
    if (!title.trim()) {
      setErrorMsg('Sila masukkan tajuk petikan.');
      return;
    }
    if (!story.trim()) {
      setErrorMsg('Sila masukkan isi petikan.');
      return;
    }
    const emptyQ = questions.some((q) => !q.question.trim());
    if (emptyQ) {
      setErrorMsg('Sila pastikan kesemua 5 soalan pemahaman diisi.');
      return;
    }

    onConfirm({
      title: title.trim(),
      story: story.trim(),
      questions: questions.slice(0, 5).map((q, idx) => ({
        id: `q${idx + 1}`,
        question: q.question.trim(),
        sampleAnswer: q.sampleAnswer?.trim() || '',
      })),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-4 sm:p-5 shadow-2xl border border-stone-200 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-3">
          <div>
            <h3 className="font-bold text-base text-stone-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600" />
              Bina & Sunting Petikan Pemahaman
            </h3>
            <p className="text-xs text-stone-500">
              Bina petikan sendiri atau gunakan bantuan AI untuk menghasilkan 1 petikan dan 5 soalan.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Helper Banner */}
        <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 mb-3 flex flex-col gap-2">
          <label className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Topik / Idea Petikan untuk Bantuan AI:
          </label>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="Contoh: Hobi, Kucing comel, Lawatan ke zoo, Kesihatan diri..."
              className="flex-1 text-xs px-3 py-2 border border-amber-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-stone-800"
            />
            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={isGeneratingAI}
              className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isGeneratingAI ? 'Menjana Petikan...' : 'Bantu JELAS Bina Petikan'}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg mb-2">
            {errorMsg}
          </div>
        )}

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 text-xs">
          {/* Passage Title */}
          <div>
            <label className="block font-bold text-stone-800 mb-1">
              Tajuk Petikan:
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan tajuk petikan..."
              className="w-full text-xs font-semibold px-3 py-2 border border-stone-300 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-800 text-stone-900"
            />
          </div>

          {/* Story / Passage Body */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block font-bold text-stone-800">
                Isi Petikan / Cerita (Sekolah Rendah):
              </label>
              <span className="text-[11px] text-stone-500 font-medium">
                {story.trim().split(/\s+/).filter(Boolean).length} patah perkataan
              </span>
            </div>
            <textarea
              rows={4}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Taip isi petikan di sini (gunakan baris kosong untuk perenggan baru)..."
              className="w-full text-xs leading-relaxed px-3 py-2 border border-stone-300 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-800 text-stone-900"
            />
          </div>

          {/* 5 Questions Section */}
          <div className="border-t border-stone-200 pt-3">
            <div className="flex items-center justify-between mb-2">
              <label className="font-bold text-stone-800 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-stone-600" />
                5 Soalan Pemahaman (Jawapan wajib terdapat dalam petikan):
              </label>
              <span className="text-[11px] font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                Tepat 5 Soalan
              </span>
            </div>

            <div className="space-y-2">
              {questions.map((q, idx) => (
                <div key={q.id || idx} className="flex items-start gap-2 bg-stone-50 p-2 rounded-lg border border-stone-200">
                  <span className="font-bold text-xs text-stone-700 mt-1.5 w-5 text-right">
                    {idx + 1}.
                  </span>
                  <div className="flex-1 space-y-1">
                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) => handleQuestionChange(idx, e.target.value)}
                      placeholder={`Soalan ${idx + 1}...`}
                      className="w-full text-xs px-2.5 py-1.5 border border-stone-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-stone-800 text-stone-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-stone-200 pt-3 mt-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            Gunakan Petikan Ini
          </button>
        </div>
      </div>
    </div>
  );
};
