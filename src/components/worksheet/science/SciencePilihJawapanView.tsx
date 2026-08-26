import React from 'react';
import { SciencePilihItem, AppSettings } from '../../../types';

interface Props {
  items: SciencePilihItem[];
  settings: AppSettings;
}

export const SciencePilihJawapanView: React.FC<Props> = ({ items, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const gapClass = isSpacious ? 'gap-y-4' : 'gap-y-3';

  // 2 columns
  const leftCol = items.slice(0, Math.ceil(items.length / 2));
  const rightCol = items.slice(Math.ceil(items.length / 2));

  const renderColumn = (colItems: SciencePilihItem[], startIdx: number) => (
    <div className={`flex flex-col ${gapClass} flex-1`}>
      {colItems.map((item, index) => {
        const qNumber = startIdx + index + 1;
        return (
          <div
            key={item.id}
            className="border border-stone-300 rounded-lg p-2.5 bg-white text-xs flex flex-col justify-between"
          >
            <p className="font-semibold text-black leading-snug mb-1.5">
              <span className="font-bold mr-1">({qNumber})</span> {item.question}
            </p>

            <div className="grid grid-cols-2 gap-x-2 gap-y-1 pl-3 my-1">
              {item.options.map((opt) => (
                <div key={opt.label} className="flex items-center gap-1">
                  <span className="font-bold text-stone-700">{opt.label}.</span>
                  <span className="text-stone-900">{opt.text}</span>
                </div>
              ))}
            </div>

            {/* Answer line */}
            <div className="mt-2 pt-1 border-t border-dashed border-stone-200 flex items-center justify-end">
              <span className="text-[11px] font-semibold mr-1.5 text-stone-700">Jawapan:</span>
              <div className="w-20 border-b border-black h-4"></div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="w-full flex gap-x-5">
      {renderColumn(leftCol, 0)}
      {renderColumn(rightCol, leftCol.length)}
    </div>
  );
};
