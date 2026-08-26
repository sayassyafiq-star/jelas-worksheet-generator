import React from 'react';
import { WorksheetData } from '../../types';
import { Trash2, Printer, Eye, Calendar, Clock, BookOpen, AlertCircle } from 'lucide-react';

interface Props {
  history: WorksheetData[];
  onSelectWorksheet: (worksheet: WorksheetData) => void;
  onDeleteWorksheet: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryView: React.FC<Props> = ({
  history,
  onSelectWorksheet,
  onDeleteWorksheet,
  onClearAll,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 tracking-tight">
            Sejarah Lembaran Kerja
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Rekod janaan sebelum ini disimpan pada peranti anda ({history.length} rekod).
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Padam semua rekod sejarah janaan?')) {
                onClearAll();
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Kosongkan Sejarah</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {history.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-8 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-stone-800 text-sm mb-1">
            Tiada Sejarah Janaan
          </h3>
          <p className="text-xs text-stone-500 max-w-xs">
            Lembaran kerja yang anda jana akan disimpan secara automatik di sini untuk dicetak semula bila-bila masa.
          </p>
        </div>
      ) : (
        /* History Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {history.map((ws) => (
            <div
              key={ws.id}
              className="bg-white border border-stone-200 hover:border-stone-400 rounded-2xl p-4 transition-all hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      ws.subject === 'matematik'
                        ? 'bg-blue-100 text-blue-800'
                        : ws.subject === 'bm'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}
                  >
                    {ws.subject === 'matematik'
                      ? 'Matematik'
                      : ws.subject === 'bm'
                      ? 'Bahasa Melayu'
                      : 'Sains'}
                  </span>

                  <span className="text-[11px] font-mono font-semibold text-stone-500">
                    {ws.id}
                  </span>
                </div>

                <h3 className="font-bold text-stone-900 text-sm leading-snug mb-1">
                  {ws.subtitle}
                </h3>

                <p className="text-xs text-stone-500 line-clamp-1 mb-3">
                  {ws.configSummary || ws.title}
                </p>

                <div className="flex items-center gap-3 text-[11px] text-stone-400 border-t border-stone-100 pt-2.5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {ws.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {ws.time}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-4 pt-2 border-t border-stone-100">
                <button
                  onClick={() => onDeleteWorksheet(ws.id)}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Padam rekod"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectWorksheet(ws)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Buka / Cetak</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
