import React from 'react';
import { MathPolaItem, AppSettings } from '../../../types';

interface Props {
  items: MathPolaItem[];
  settings: AppSettings;
}

export const MathPolaNomborView: React.FC<Props> = ({ items, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const gapClass = isSpacious ? 'gap-y-3.5' : settings.spacing === 'compact' ? 'gap-y-2' : 'gap-y-2.5';

  return (
    <div className={`w-full flex flex-col ${gapClass}`}>
      {items.map((item, idx) => {
        const qNumber = idx + 1;
        return (
          <div
            key={item.id}
            className="border border-stone-300 rounded-lg p-2.5 bg-white flex flex-col justify-between"
          >
            {/* Header info */}
            <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-stone-200">
              <span className="font-bold text-xs bg-stone-100 px-2 py-0.5 rounded text-stone-800">
                Soalan {qNumber}
              </span>
              <span className="text-[11px] text-stone-500 font-medium">
                {item.patternDesc}
              </span>
            </div>

            {/* Sequence with blanks */}
            <div className="flex items-center justify-center gap-2 flex-wrap py-0.5">
              {item.sequence.map((val, sIdx) => {
                const isLast = sIdx === item.sequence.length - 1;
                const isBlank = val === null;

                return (
                  <React.Fragment key={sIdx}>
                    {isBlank ? (
                      <div className="w-14 h-9 border-2 border-dashed border-stone-800 rounded-md bg-stone-50 flex items-center justify-center">
                        {/* Student writes here */}
                      </div>
                    ) : (
                      <div className="min-w-10 h-9 px-2 border border-stone-300 rounded-md bg-stone-100 flex items-center justify-center font-mono font-bold text-sm text-black">
                        {val}
                      </div>
                    )}
                    {!isLast && <span className="font-bold text-stone-400">,</span>}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
