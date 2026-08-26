import React from 'react';
import { Home, FileText, Settings, History, Sparkles } from 'lucide-react';

export type NavTab = 'home' | 'worksheet' | 'history' | 'settings';

interface Props {
  currentTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  hasActiveWorksheet: boolean;
  historyCount: number;
}

export const Navbar: React.FC<Props> = ({
  currentTab,
  onTabChange,
  hasActiveWorksheet,
  historyCount,
}) => {
  return (
    <>
      {/* Desktop Header */}
      <header className="no-print w-full bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <button
            onClick={() => onTabChange('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-stone-900 text-white flex items-center justify-center font-black text-base shadow-xs group-hover:scale-105 transition-transform">
              J
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-stone-900 tracking-tight">
                  JELAS
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 uppercase">
                  V1
                </span>
              </div>
              <p className="text-[10px] text-stone-500 font-medium">
                Create. Print. Teach.
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onTabChange('home')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                currentTab === 'home'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Utama</span>
            </button>

            <button
              onClick={() => onTabChange('worksheet')}
              disabled={!hasActiveWorksheet}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                currentTab === 'worksheet'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : hasActiveWorksheet
                  ? 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  : 'text-stone-300 cursor-not-allowed'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Worksheet</span>
              {hasActiveWorksheet && (
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              )}
            </button>

            <button
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all relative ${
                currentTab === 'history'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Sejarah</span>
              {historyCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-stone-200 text-stone-700 text-[10px] font-bold">
                  {historyCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onTabChange('settings')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                currentTab === 'settings'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Tetapan</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="no-print md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-stone-200 px-3 py-2 flex items-center justify-around shadow-lg">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-bold transition-colors ${
            currentTab === 'home' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Utama</span>
        </button>

        <button
          onClick={() => onTabChange('worksheet')}
          disabled={!hasActiveWorksheet}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-bold transition-colors relative ${
            currentTab === 'worksheet'
              ? 'text-stone-900'
              : hasActiveWorksheet
              ? 'text-stone-400 hover:text-stone-700'
              : 'text-stone-200'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span>Worksheet</span>
          {hasActiveWorksheet && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-amber-400"></span>
          )}
        </button>

        <button
          onClick={() => onTabChange('history')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-bold transition-colors ${
            currentTab === 'history' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <History className="w-5 h-5" />
          <span>Sejarah</span>
        </button>

        <button
          onClick={() => onTabChange('settings')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-bold transition-colors ${
            currentTab === 'settings' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Tetapan</span>
        </button>
      </nav>
    </>
  );
};
