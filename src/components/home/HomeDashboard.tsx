import React from 'react';
import { Subject, ExerciseType } from '../../types';
import { Sparkles, Calculator, BookText, ArrowRight, CheckCircle2, Wand2 } from 'lucide-react';

export type QuickPresetType =
  | 'math_tambah'
  | 'math_lazim_tolak'
  | 'math_pola'
  | 'bm_baca'
  | 'bm_susun'
  | 'bm_salin';

interface Props {
  onSelectSubject: (subject: Subject, exerciseType?: ExerciseType) => void;
  onQuickGenerate: (type: QuickPresetType) => void;
}

export const HomeDashboard: React.FC<Props> = ({
  onSelectSubject,
  onQuickGenerate,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 sm:py-10 flex flex-col gap-8">
      {/* Hero Header */}
      <div className="text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-700 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Worksheet Generator Sekolah Rendah</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 mb-2">
          JELAS
        </h1>
        <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-stone-500 mb-1">
          Janaan Edukasi & Latihan Aktif Sekolah
        </p>
        <p className="text-xs sm:text-sm text-stone-600 font-medium max-w-md">
          Create. Print. Teach. Hasilkan lembaran kerja A4 sedia cetak dalam beberapa saat.
        </p>
      </div>

      {/* Quick 1-Click Generation Presets */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-stone-700" /> Janaan Pantas (1-Klik)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { id: 'math_tambah', label: 'MT: Tambah ≤100', color: 'hover:border-blue-400 hover:bg-blue-50/50' },
            { id: 'math_lazim_tolak', label: 'MT: Lazim Tolak', color: 'hover:border-blue-400 hover:bg-blue-50/50' },
            { id: 'math_pola', label: 'MT: Pola Nombor', color: 'hover:border-blue-400 hover:bg-blue-50/50' },
            { id: 'bm_baca', label: 'BM: Baca & Faham', color: 'hover:border-emerald-400 hover:bg-emerald-50/50' },
            { id: 'bm_susun', label: 'BM: Susun Ayat', color: 'hover:border-emerald-400 hover:bg-emerald-50/50' },
            { id: 'bm_salin', label: 'BM: Salin Ayat', color: 'hover:border-emerald-400 hover:bg-emerald-50/50' },
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => onQuickGenerate(preset.id as QuickPresetType)}
              className={`p-3 bg-white border border-stone-200 rounded-2xl text-left text-xs font-bold text-stone-800 transition-all active:scale-95 shadow-xs ${preset.color} flex flex-col justify-between h-18 cursor-pointer`}
            >
              <span>{preset.label}</span>
              <span className="text-[10px] text-stone-400 font-semibold flex items-center gap-0.5">
                Jana Serta-merta →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2 Main Primary Subject Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
        {/* 1. MATEMATIK CARD */}
        <div className="bg-white border-2 border-stone-200 hover:border-stone-900 rounded-3xl p-6 sm:p-7 transition-all hover:shadow-lg flex flex-col justify-between group">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Calculator className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-stone-900 mb-1">
              Matematik
            </h3>
            <p className="text-xs text-stone-500 mb-5 leading-relaxed">
              Latihan kira-kira bersistematik dengan format mini-grid operasi asas dan pola nombor.
            </p>

            <div className="space-y-2 border-t border-stone-100 pt-4 mb-6">
              {[
                { type: 'math_ayat', name: 'Ayat Matematik (+, -, ×, ÷)' },
                { type: 'math_lazim', name: 'Bentuk Lazim (Mini-Grid)' },
                { type: 'math_pola', name: 'Pola Nombor (Menaik / Menurun)' },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => onSelectSubject('matematik', item.type as ExerciseType)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-stone-100 text-xs font-medium text-stone-700 flex items-center justify-between group/sub transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    {item.name}
                  </span>
                  <span className="text-stone-400 group-hover/sub:text-stone-900 text-[11px] font-semibold">
                    Pilih →
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onSelectSubject('matematik')}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-stone-900 hover:bg-black text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <span>Bina Latihan Matematik</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 2. BAHASA MELAYU CARD */}
        <div className="bg-white border-2 border-stone-200 hover:border-stone-900 rounded-3xl p-6 sm:p-7 transition-all hover:shadow-lg flex flex-col justify-between group">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <BookText className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-stone-900 mb-1">
              Bahasa Melayu
            </h3>
            <p className="text-xs text-stone-500 mb-5 leading-relaxed">
              Latihan pemahaman, tatabahasa, susun perkataan dan salin ayat dengan garisan kemas.
            </p>

            <div className="space-y-2 border-t border-stone-100 pt-4 mb-6">
              {[
                { type: 'bm_susun', name: 'Susun Perkataan' },
                { type: 'bm_baca', name: 'Baca & Faham (5 Soalan)' },
                { type: 'bm_pilih', name: 'Pilih Jawapan (Objektif)' },
                { type: 'bm_salin', name: 'Salin Ayat (Tulisan Kemas)' },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => onSelectSubject('bm', item.type as ExerciseType)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-stone-100 text-xs font-medium text-stone-700 flex items-center justify-between group/sub transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {item.name}
                  </span>
                  <span className="text-stone-400 group-hover/sub:text-stone-900 text-[11px] font-semibold">
                    Pilih →
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onSelectSubject('bm')}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-stone-900 hover:bg-black text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <span>Bina Latihan Bahasa Melayu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
