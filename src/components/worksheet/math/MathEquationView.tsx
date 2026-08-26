import React from 'react';
import { MathEquationItem, AppSettings } from '../../../types';

interface Props {
  items: MathEquationItem[];
  settings: AppSettings;
}

export const MathEquationView: React.FC<Props> = ({ items, settings }) => {
  const isLargeFont = settings.fontSize === 'large';
  const isSpacious = settings.spacing === 'spacious';
  const isLargeAnswer = settings.answerSpace === 'large';

  // Two columns
  const leftCol = items.slice(0, Math.ceil(items.length / 2));
  const rightCol = items.slice(Math.ceil(items.length / 2));

  const gapClass = isSpacious ? 'gap-y-6' : settings.spacing === 'compact' ? 'gap-y-3.5' : 'gap-y-5';
  const fontClass = isLargeFont ? 'text-lg' : settings.fontSize === 'small' ? 'text-sm' : 'text-base';
  const boxWidth = isLargeAnswer ? 'w-24' : 'w-20';

  const renderColumn = (colItems: MathEquationItem[], startIdx: number) => (
    <div className={`flex flex-col ${gapClass} flex-1`}>
      {colItems.map((item, index) => {
        const qNumber = startIdx + index + 1;
        return (
          <div
            key={item.id}
            className={`flex items-center justify-between py-1.5 px-3 border border-stone-200 rounded-md bg-white ${fontClass}`}
          >
            <div className="flex items-center">
              <span className="w-7 font-bold text-stone-500 mr-2 text-sm">({qNumber})</span>
              <span className="font-mono font-semibold tracking-wider text-black">
                {item.num1} {item.op} {item.num2} =
              </span>
            </div>
            <div className={`h-9 ${boxWidth} border-2 border-black rounded flex items-center justify-center bg-white`}>
              {/* Blank space for student answer */}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="w-full flex gap-x-6">
      {renderColumn(leftCol, 0)}
      {renderColumn(rightCol, leftCol.length)}
    </div>
  );
};
