import React from 'react';
import { BMSalinItem, AppSettings } from '../../../types';

interface Props {
  items: BMSalinItem[];
  settings: AppSettings;
}

export const BMSalinAyatView: React.FC<Props> = ({ items, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const isLargeAnswer = settings.answerSpace === 'large';
  const gapClass = isSpacious ? 'gap-y-6' : settings.spacing === 'compact' ? 'gap-y-3.5' : 'gap-y-4.5';
  const guideHeight = isLargeAnswer ? 'h-14' : 'h-11';

  return (
    <div className={`w-full flex flex-col ${gapClass}`}>
      {items.map((item, idx) => {
        const qNumber = idx + 1;
        return (
          <div
            key={item.id}
            className="border border-stone-400 rounded-lg p-3 bg-white flex flex-col gap-2 shadow-xs"
          >
            {/* Target Sentence Display */}
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-stone-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                {qNumber}
              </span>
              <p className="font-semibold text-sm text-stone-900 tracking-wide">
                {item.sentence}
              </p>
            </div>

            {/* Primary School Handwriting 3-Line Guideline Box */}
            <div className={`w-full ${guideHeight} border border-stone-300 rounded-md relative px-3 py-1 flex flex-col justify-between bg-stone-50`}>
              {/* Top boundary */}
              <div className="w-full border-b border-stone-300"></div>
              {/* Middle dashed midline */}
              <div className="w-full border-b border-dashed border-stone-400"></div>
              {/* Bottom baseline */}
              <div className="w-full border-b-2 border-stone-800"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
