import React from 'react';
import { MathBentukLazimItem, AppSettings } from '../../../types';

interface Props {
  items: MathBentukLazimItem[];
  settings: AppSettings;
}

export const MathBentukLazimView: React.FC<Props> = ({ items, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const isLargeAnswer = settings.answerSpace === 'large';

  // Grid of questions: 2 columns, 3 to 4 rows
  const gridGap = isSpacious ? 'gap-y-6 gap-x-8' : settings.spacing === 'compact' ? 'gap-y-3.5 gap-x-5' : 'gap-y-5 gap-x-6';
  const boxSize = isLargeAnswer ? 'w-8 h-8 text-base' : 'w-7 h-7 text-sm';

  return (
    <div className={`w-full grid grid-cols-2 ${gridGap}`}>
      {items.map((item, idx) => {
        const qNumber = idx + 1;
        const sNum1 = String(item.num1);
        const sNum2 = String(item.num2);
        const colCount = Math.max(sNum1.length, sNum2.length, String(item.answer).length) + 1; // extra col for operator

        // Pad digits with empty cells
        const row1Digits = sNum1.padStart(colCount, ' ').split('');
        const row2Digits = sNum2.padStart(colCount, ' ').split('');

        return (
          <div
            key={item.id}
            className="border-2 border-stone-800 rounded-lg p-3 bg-white flex flex-col items-center justify-between"
          >
            {/* Header: Question Number & Equation Reference */}
            <div className="w-full flex items-center justify-between border-b border-stone-200 pb-1.5 mb-2">
              <span className="font-bold text-xs bg-stone-100 px-2 py-0.5 rounded text-stone-800">
                Soalan {qNumber}
              </span>
              <span className="font-mono text-xs text-stone-600">
                {item.num1} {item.op} {item.num2} = ___
              </span>
            </div>

            {/* Mini Grid Column Calculation Box */}
            <div className="inline-block my-1">
              {/* Row 0: Carry/Borrowing Mini Row */}
              <div className="flex justify-end gap-1 mb-1">
                {Array.from({ length: colCount }).map((_, cIdx) => (
                  <div
                    key={`carry_${cIdx}`}
                    className="w-7 h-5 border border-dashed border-stone-300 rounded text-[10px] text-center text-stone-400"
                  ></div>
                ))}
              </div>

              {/* Row 1: First Number */}
              <div className="flex justify-end gap-1 mb-1">
                {row1Digits.map((char, cIdx) => (
                  <div
                    key={`r1_${cIdx}`}
                    className={`${boxSize} border border-stone-400 rounded flex items-center justify-center font-mono font-bold text-black bg-stone-50`}
                  >
                    {char.trim() !== '' ? char : ''}
                  </div>
                ))}
              </div>

              {/* Row 2: Operator + Second Number */}
              <div className="flex justify-end gap-1 mb-1 items-center">
                {row2Digits.map((char, cIdx) => {
                  const isOperatorCol = cIdx === 0;
                  return (
                    <div
                      key={`r2_${cIdx}`}
                      className={`${boxSize} border ${isOperatorCol ? 'border-transparent font-extrabold text-base' : 'border-stone-400 bg-stone-50'} rounded flex items-center justify-center font-mono font-bold text-black`}
                    >
                      {isOperatorCol ? item.op : char.trim() !== '' ? char : ''}
                    </div>
                  );
                })}
              </div>

              {/* Divider Line */}
              <div className="w-full h-0.5 bg-black my-1"></div>

              {/* Row 3: Answer Mini-Grid Row */}
              <div className="flex justify-end gap-1 mt-1">
                {Array.from({ length: colCount }).map((_, cIdx) => (
                  <div
                    key={`ans_${cIdx}`}
                    className={`${boxSize} border-2 border-black rounded flex items-center justify-center bg-white`}
                  >
                    {/* Blank space for student to write answer digits */}
                  </div>
                ))}
              </div>

              {/* Double Bottom Line for Accounting style */}
              <div className="w-full h-0.5 bg-black mt-1"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
