import React from 'react';
import { BMSusunItem, AppSettings } from '../../../types';

interface Props {
  items: BMSusunItem[];
  settings: AppSettings;
}

export const BMSusunPerkataanView: React.FC<Props> = ({ items, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const gapClass = isSpacious ? 'gap-y-6' : settings.spacing === 'compact' ? 'gap-y-3' : 'gap-y-4';

  return (
    <div className={`w-full flex flex-col ${gapClass}`}>
      {items.map((item, idx) => {
        const qNumber = idx + 1;
        return (
          <div
            key={item.id}
            className="border border-stone-300 rounded-lg p-3 bg-white flex flex-col gap-2"
          >
            {/* Scrambled Words */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-xs bg-stone-100 px-2 py-0.5 rounded text-stone-800 self-start">
                {qNumber}.
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {item.scrambledWords.map((word, wIdx) => (
                  <React.Fragment key={wIdx}>
                    <span className="px-2.5 py-1 bg-stone-100 border border-stone-300 rounded-md font-medium text-xs text-black">
                      {word}
                    </span>
                    {wIdx < item.scrambledWords.length - 1 && (
                      <span className="text-stone-400 font-bold text-xs">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Answer Writing Space: double ruled handwriting lines */}
            <div className="mt-1 pl-6">
              <div className="w-full h-8 border-b-2 border-dashed border-stone-400"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
