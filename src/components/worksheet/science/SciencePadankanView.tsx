import React from 'react';
import { SciencePadankanItem, AppSettings } from '../../../types';

interface Props {
  content: SciencePadankanItem;
  settings: AppSettings;
}

export const SciencePadankanView: React.FC<Props> = ({ content, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const itemHeight = isSpacious ? 'h-14' : 'h-12';

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 2 Matching Columns */}
      <div className="w-full flex items-stretch justify-between gap-6 px-2 my-2">
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-3">
          {content.leftItems.map((item, idx) => (
            <div
              key={item.id}
              className={`w-full ${itemHeight} border-2 border-stone-800 rounded-lg p-2.5 bg-white flex items-center justify-between shadow-xs`}
            >
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-stone-100 border border-stone-400 font-bold text-xs flex items-center justify-center text-stone-800">
                  {idx + 1}
                </span>
                <span className="font-semibold text-xs text-black">{item.text}</span>
              </div>
              {/* Connecting node circle on right */}
              <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-stone-100 -mr-4 z-10"></div>
            </div>
          ))}
        </div>

        {/* Center Drawing Space */}
        <div className="w-16 flex flex-col items-center justify-center">
          <div className="h-full border-r border-dashed border-stone-300"></div>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col gap-3">
          {content.rightItems.map((item, idx) => {
            const letter = String.fromCharCode(65 + idx); // A, B, C, D, E
            return (
              <div
                key={item.id}
                className={`w-full ${itemHeight} border-2 border-stone-800 rounded-lg p-2.5 bg-white flex items-center justify-between shadow-xs`}
              >
                {/* Connecting node circle on left */}
                <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-stone-100 -ml-4 z-10"></div>
                <div className="flex items-center gap-2 flex-1 pl-2">
                  <span className="w-5 h-5 rounded-md bg-stone-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span className="text-xs text-stone-900 leading-snug">{item.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
