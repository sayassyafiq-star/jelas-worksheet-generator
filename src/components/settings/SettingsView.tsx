import React from 'react';
import { AppSettings, FontFamilyOption, FontSizeOption, SpacingOption, AnswerSpaceOption } from '../../types';
import { Type, MoveVertical, Square, Hash, Check } from 'lucide-react';

interface Props {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
}

export const SettingsView: React.FC<Props> = ({ settings, onUpdateSettings }) => {
  const update = (partial: Partial<AppSettings>) => {
    onUpdateSettings({ ...settings, ...partial });
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6 border-b border-stone-200 pb-4">
        <h2 className="text-xl font-bold text-stone-900 tracking-tight">
          Tetapan JELAS
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Ubah suai tipografi, saiz dan ruang lembaran kerja mengikut keperluan murid anda.
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Font Family */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Type className="w-4 h-4 text-stone-700" />
            <h3 className="text-sm font-bold text-stone-900">Jenis Fon (Typography)</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'century', name: 'Century Gothic', desc: 'Default (Geometrik & Jelas)' },
              { id: 'montserrat', name: 'Montserrat', desc: 'Moden & Kemas' },
              { id: 'questrial', name: 'Questrial', desc: 'Bulat & Mesra Kanak-kanak' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => update({ font: f.id as FontFamilyOption })}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  settings.font === f.id
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-bold text-xs">{f.name}</span>
                  {settings.font === f.id && <Check className="w-4 h-4 text-amber-300" />}
                </div>
                <span className="text-[11px] opacity-75">{f.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Font Size */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold text-stone-700">A</span>
            <h3 className="text-sm font-bold text-stone-900">Saiz Fon</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'small', label: 'Kecil' },
              { id: 'medium', label: 'Sederhana (Standard)' },
              { id: 'large', label: 'Besar (Tahap 1)' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => update({ fontSize: s.id as FontSizeOption })}
                className={`py-3 px-2 rounded-2xl border text-xs font-bold transition-all text-center ${
                  settings.fontSize === s.id
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Spacing */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <MoveVertical className="w-4 h-4 text-stone-700" />
            <h3 className="text-sm font-bold text-stone-900">Jarak Antara Soalan (Spacing)</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'compact', label: 'Padat' },
              { id: 'comfortable', label: 'Selesa (Standard)' },
              { id: 'spacious', label: 'Luas' },
            ].map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => update({ spacing: sp.id as SpacingOption })}
                className={`py-3 px-2 rounded-2xl border text-xs font-bold transition-all text-center ${
                  settings.spacing === sp.id
                    ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Answer Space & Show Generation ID */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Square className="w-4 h-4 text-stone-700" />
              <h3 className="text-sm font-bold text-stone-900">Ruang Jawapan Murid</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'standard', label: 'Standard' },
                { id: 'large', label: 'Lebih Luas' },
              ].map((ans) => (
                <button
                  key={ans.id}
                  type="button"
                  onClick={() => update({ answerSpace: ans.id as AnswerSpaceOption })}
                  className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                    settings.answerSpace === ans.id
                      ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {ans.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Hash className="w-4 h-4 text-stone-700" />
              <h3 className="text-sm font-bold text-stone-900">ID Janaan Pada Cetakan</h3>
            </div>
            <button
              type="button"
              onClick={() => update({ showGenerationId: !settings.showGenerationId })}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                settings.showGenerationId
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>{settings.showGenerationId ? 'Paparkan ID Janaan' : 'Sembunyikan ID'}</span>
              <div
                className={`w-8 h-4 rounded-full p-0.5 transition-colors ${
                  settings.showGenerationId ? 'bg-amber-400' : 'bg-stone-300'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full bg-white transition-transform ${
                    settings.showGenerationId ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
