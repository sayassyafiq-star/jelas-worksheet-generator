import React from 'react';
import { WorksheetData, AppSettings } from '../../types';

interface HeaderProps {
  worksheet: WorksheetData;
  settings: AppSettings;
}

export const WorksheetHeader: React.FC<HeaderProps> = ({ worksheet, settings }) => {
  return (
    <div className="w-full border-b-2 border-black pb-3 mb-4 text-black">
      {/* Centered Main Subject Title & Subtitle */}
      <div className="text-center mb-2.5">
        <h1 className="text-xl font-bold tracking-wider uppercase m-0 leading-tight">
          {worksheet.title}
        </h1>
        <p className="text-xs font-semibold tracking-wide uppercase mt-0.5 text-black">
          {worksheet.subtitle}
        </p>
      </div>

      {/* Metadata Fields (Compact, wide name field) */}
      <div className="flex flex-wrap items-center justify-between text-xs font-medium pt-1 px-1 gap-y-1.5">
        <div className="flex-1 min-w-[200px] flex items-center">
          <span className="font-semibold mr-1.5 whitespace-nowrap">Nama:</span>
          <span className="flex-1 border-b border-black inline-block min-w-[140px] h-4"></span>
        </div>

        <div className="w-28 flex items-center mx-3">
          <span className="font-semibold mr-1.5 whitespace-nowrap">Kelas:</span>
          <span className="flex-1 border-b border-black inline-block min-w-[50px] h-4"></span>
        </div>

        <div className="w-32 flex items-center">
          <span className="font-semibold mr-1.5 whitespace-nowrap">Tarikh:</span>
          <span className="flex-1 border-b border-black inline-block min-w-[60px] h-4"></span>
        </div>
      </div>

      {/* Instructions */}
      {worksheet.instructions && (
        <div className="mt-2.5 pt-1.5 border-t border-stone-300 text-xs italic text-stone-800">
          <strong>Arahan:</strong> {worksheet.instructions}
        </div>
      )}
    </div>
  );
};

export const WorksheetFooter: React.FC<{ worksheetId: string; showId: boolean }> = ({ worksheetId, showId }) => {
  if (!showId) return null;
  return (
    <div className="w-full mt-auto pt-2 border-t border-stone-200 flex items-center justify-between text-[9px] text-stone-600 font-mono">
      <span>JELAS — Janaan Edukasi & Latihan Aktif Sekolah</span>
      <span>ID: {worksheetId}</span>
    </div>
  );
};
