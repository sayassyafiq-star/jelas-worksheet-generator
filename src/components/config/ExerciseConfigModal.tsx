import React, { useState } from 'react';
import { Subject, ExerciseType, MathOperation, MathLevel, PolaDirection, PolaDifficulty, LabellingTarget, MatchingTopic, BMBacaItem } from '../../types';
import { X, Sparkles, SlidersHorizontal, FileEdit, BookOpen } from 'lucide-react';
import { SentenceEditorModal } from '../modals/SentenceEditorModal';
import { PassageEditorModal } from '../modals/PassageEditorModal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  selectedSubject: Subject;
  initialExercise?: ExerciseType;
  onGenerate: (payload: {
    subject: Subject;
    exerciseType: ExerciseType;
    mathConfig?: {
      operation?: MathOperation;
      level?: MathLevel;
      polaDirection?: PolaDirection;
      polaDifficulty?: PolaDifficulty;
    };
    bmConfig?: {
      salinOption?: 'manual' | 'auto';
      sentences?: string[];
      bacaOption?: 'manual' | 'auto';
      customPassage?: BMBacaItem;
    };
    scienceConfig?: { labellingTarget?: LabellingTarget; matchingTopic?: MatchingTopic };
  }) => void;
}

export const ExerciseConfigModal: React.FC<Props> = ({
  isOpen,
  onClose,
  selectedSubject,
  initialExercise,
  onGenerate,
}) => {
  const [exerciseType, setExerciseType] = useState<ExerciseType>(
    initialExercise || (selectedSubject === 'matematik' ? 'math_ayat' : 'bm_susun')
  );

  // Math State
  const [mathOp, setMathOp] = useState<MathOperation>('tambah');
  const [mathLevel, setMathLevel] = useState<MathLevel>('w100');
  const [polaDirection, setPolaDirection] = useState<PolaDirection>('menaik');
  const [polaDifficulty, setPolaDifficulty] = useState<PolaDifficulty>('tahap_1');

  // BM State
  const [bmSalinOption, setBmSalinOption] = useState<'manual' | 'auto'>('auto');
  const [bmSentences, setBmSentences] = useState<string[]>([]);
  const [showSentenceEditor, setShowSentenceEditor] = useState(false);

  const [bmBacaOption, setBmBacaOption] = useState<'manual' | 'auto'>('auto');
  const [bmCustomPassage, setBmCustomPassage] = useState<BMBacaItem | undefined>(undefined);
  const [showPassageEditor, setShowPassageEditor] = useState(false);

  // Science State
  const [labellingTarget, setLabellingTarget] = useState<LabellingTarget>('kucing');
  const [matchingTopic, setMatchingTopic] = useState<MatchingTopic>('habitat');

  if (!isOpen) return null;

  const handleGenerateClick = () => {
    onGenerate({
      subject: selectedSubject,
      exerciseType,
      mathConfig: {
        operation: mathOp,
        level: mathLevel,
        polaDirection,
        polaDifficulty,
      },
      bmConfig: {
        salinOption: bmSalinOption,
        sentences: bmSentences,
        bacaOption: bmBacaOption,
        customPassage: bmCustomPassage,
      },
      scienceConfig: { labellingTarget, matchingTopic },
    });
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 flex flex-col max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-stone-900 text-white flex items-center justify-center font-bold text-sm">
                {selectedSubject === 'matematik' ? 'MT' : 'BM'}
              </div>
              <div>
                <h3 className="font-bold text-base text-stone-900 capitalize">
                  {selectedSubject === 'matematik' ? 'Matematik' : 'Bahasa Melayu'}
                </h3>
                <p className="text-xs text-stone-500">Pilih jenis latihan dan tetapan.</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 1. Select Exercise Type */}
          <div className="mb-5">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              Jenis Latihan
            </label>
            <div className="grid grid-cols-2 gap-2">
              {selectedSubject === 'matematik' && (
                <>
                  <button
                    type="button"
                    onClick={() => setExerciseType('math_ayat')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'math_ayat'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Ayat Matematik
                  </button>
                  <button
                    type="button"
                    onClick={() => setExerciseType('math_lazim')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'math_lazim'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Bentuk Lazim (Grid)
                  </button>
                  <button
                    type="button"
                    onClick={() => setExerciseType('math_pola')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all col-span-2 cursor-pointer ${
                      exerciseType === 'math_pola'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Pola Nombor (Menaik / Menurun)
                  </button>
                </>
              )}

              {selectedSubject !== 'matematik' && (
                <>
                  <button
                    type="button"
                    onClick={() => setExerciseType('bm_susun')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'bm_susun'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Susun Perkataan
                  </button>
                  <button
                    type="button"
                    onClick={() => setExerciseType('bm_baca')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'bm_baca'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Baca & Faham (5 Soalan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setExerciseType('bm_pilih')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'bm_pilih'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Pilih Jawapan
                  </button>
                  <button
                    type="button"
                    onClick={() => setExerciseType('bm_salin')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      exerciseType === 'bm_salin'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Salin Ayat (Maks 5)
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 2. Specific Configurations */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 mb-6">
            {/* Math Ayat / Lazim Config */}
            {(exerciseType === 'math_ayat' || exerciseType === 'math_lazim') && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Operasi
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['tambah', 'tolak', 'darab', 'bahagi'] as MathOperation[]).map((op) => (
                      <button
                        key={op}
                        type="button"
                        onClick={() => {
                          setMathOp(op);
                          if (op === 'darab') setMathLevel('n_x_n');
                          else if (op === 'bahagi') setMathLevel('nn_div_n');
                          else setMathLevel('w100');
                        }}
                        className={`py-2 px-1 rounded-lg text-xs font-bold uppercase transition-all ${
                          mathOp === op
                            ? 'bg-stone-900 text-white'
                            : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {op === 'tambah' ? '+ Tambah' : op === 'tolak' ? '- Tolak' : op === 'darab' ? '× Darab' : '÷ Bahagi'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Tahap Kesukaran
                  </label>

                  {/* Tambah & Tolak Levels */}
                  {(mathOp === 'tambah' || mathOp === 'tolak') && (
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                      {[
                        { id: 'w10', label: 'Within 10' },
                        { id: 'w20', label: 'Within 20' },
                        { id: 'w30', label: 'Within 30' },
                        { id: 'w40', label: 'Within 40' },
                        { id: 'w50', label: 'Within 50' },
                        { id: 'w60', label: 'Within 60' },
                        { id: 'w70', label: 'Within 70' },
                        { id: 'w80', label: 'Within 80' },
                        { id: 'w90', label: 'Within 90' },
                        { id: 'w100', label: 'Within 100' },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setMathLevel(lvl.id as MathLevel)}
                          className={`py-2 px-1 rounded-lg text-xs font-semibold text-center transition-all ${
                            mathLevel === lvl.id
                              ? 'bg-stone-900 text-white shadow-xs'
                              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Darab Levels */}
                  {mathOp === 'darab' && (
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'n_x_n', label: '1-digit × 1-digit (n × n)' },
                        { id: 'nn_x_n', label: '2-digit × 1-digit (nn × n)' },
                        { id: 'nnn_x_n', label: '3-digit × 1-digit (nnn × n)' },
                        { id: 'nn_x_nn', label: '2-digit × 2-digit (nn × nn)' },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setMathLevel(lvl.id as MathLevel)}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold text-left transition-all ${
                            mathLevel === lvl.id
                              ? 'bg-stone-900 text-white'
                              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Bahagi Levels */}
                  {mathOp === 'bahagi' && (
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'n_div_n', label: '1-digit ÷ 1-digit' },
                        { id: 'nn_div_n', label: '2-digit ÷ 1-digit' },
                        { id: 'nnn_div_n', label: '3-digit ÷ 1-digit' },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setMathLevel(lvl.id as MathLevel)}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold text-center transition-all ${
                            mathLevel === lvl.id
                              ? 'bg-stone-900 text-white'
                              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Math Pola Nombor Config */}
            {exerciseType === 'math_pola' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Arah Pola Nombor
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPolaDirection('menaik')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all cursor-pointer ${
                        polaDirection === 'menaik'
                          ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span className="font-bold flex items-center gap-1.5 text-xs sm:text-sm">
                        <span>↗</span> A. Menaik
                      </span>
                      <span className={`text-[11px] ${polaDirection === 'menaik' ? 'text-stone-300' : 'text-stone-500'}`}>
                        Contoh: 5, 10, 15, __, 25
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPolaDirection('menurun')}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all cursor-pointer ${
                        polaDirection === 'menurun'
                          ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span className="font-bold flex items-center gap-1.5 text-xs sm:text-sm">
                        <span>↘</span> B. Menurun
                      </span>
                      <span className={`text-[11px] ${polaDirection === 'menurun' ? 'text-stone-300' : 'text-stone-500'}`}>
                        Contoh: 50, 45, 40, __, 30
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Tahap Kesukaran (Maksimum 7 Soalan)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      {
                        id: 'tahap_1',
                        label: 'Tahap 1',
                        title: 'Langkah Kecil',
                        desc: 'Langkah 1–5 (Nombor Asas)',
                      },
                      {
                        id: 'tahap_2',
                        label: 'Tahap 2',
                        title: 'Langkah Sederhana',
                        desc: 'Langkah 5–10 (Nombor Sederhana)',
                      },
                      {
                        id: 'tahap_3',
                        label: 'Tahap 3',
                        title: 'Langkah Besar',
                        desc: 'Langkah 10–50 (Nombor Besar)',
                      },
                    ].map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setPolaDifficulty(lvl.id as PolaDifficulty)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          polaDifficulty === lvl.id
                            ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <div className="font-bold text-xs">{lvl.label}</div>
                        <div className="text-xs font-medium">{lvl.title}</div>
                        <div className={`text-[10px] mt-1 ${polaDifficulty === lvl.id ? 'text-stone-300' : 'text-stone-500'}`}>
                          {lvl.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BM Salin Ayat Config */}
            {exerciseType === 'bm_salin' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-stone-700">
                  Kaedah Kandungan Ayat
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBmSalinOption('auto')}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all ${
                      bmSalinOption === 'auto'
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Jana Automatik
                    </span>
                    <span className="text-[11px] opacity-80">Koleksi ayat baku sekolah rendah</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBmSalinOption('manual');
                      setShowSentenceEditor(true);
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all ${
                      bmSalinOption === 'manual'
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5">
                      <FileEdit className="w-3.5 h-3.5 text-amber-400" /> Tulis Sendiri / Semak
                    </span>
                    <span className="text-[11px] opacity-80">
                      {bmSentences.length > 0 ? `${bmSentences.length} ayat siap` : 'Taip atau sunting ayat'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* BM Baca & Faham Config */}
            {exerciseType === 'bm_baca' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-stone-700">
                  Kaedah Petikan Pemahaman
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBmBacaOption('auto');
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all cursor-pointer ${
                      bmBacaOption === 'auto'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Jana Automatik
                    </span>
                    <span className="text-[11px] opacity-80">
                      Petikan pilihan daripada bank soalan KSSR
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBmBacaOption('manual');
                      setShowPassageEditor(true);
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col gap-1 transition-all cursor-pointer ${
                      bmBacaOption === 'manual'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5">
                      <FileEdit className="w-3.5 h-3.5 text-amber-400" /> Bina Sendiri / AI
                    </span>
                    <span className="text-[11px] opacity-80 truncate">
                      {bmCustomPassage ? bmCustomPassage.title : 'Bina petikan & 5 soalan'}
                    </span>
                  </button>
                </div>

                {bmBacaOption === 'manual' && bmCustomPassage && (
                  <div className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between text-xs">
                    <div className="pr-2 truncate">
                      <div className="font-bold text-stone-900 truncate">{bmCustomPassage.title}</div>
                      <div className="text-[11px] text-stone-500">
                        {bmCustomPassage.questions.length} soalan pemahaman disediakan
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPassageEditor(true)}
                      className="px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-semibold text-xs transition-colors cursor-pointer shrink-0"
                    >
                      Sunting
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Other Types (Auto) */}
            {(exerciseType === 'bm_susun' || exerciseType === 'bm_pilih') && (
              <p className="text-xs text-stone-600 italic">
                Semua soalan dan susun atur dioptimumkan secara automatik untuk cetakan A4 berkualiti tinggi.
              </p>
            )}
          </div>

          {/* Footer Submit Button */}
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleGenerateClick}
              className="flex items-center gap-2 px-6 py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>JANA LEMBARAN KERJA</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sentence Editor Sub-modal if needed */}
      <SentenceEditorModal
        isOpen={showSentenceEditor}
        onClose={() => setShowSentenceEditor(false)}
        initialSentences={bmSentences}
        onConfirm={(sentences) => {
          setBmSentences(sentences);
          setShowSentenceEditor(false);
        }}
      />

      {/* Passage Editor Sub-modal for BM Baca & Faham */}
      <PassageEditorModal
        isOpen={showPassageEditor}
        onClose={() => setShowPassageEditor(false)}
        initialData={bmCustomPassage}
        onConfirm={(passageData) => {
          setBmCustomPassage(passageData);
          setBmBacaOption('manual');
          setShowPassageEditor(false);
        }}
      />
    </>
  );
};
