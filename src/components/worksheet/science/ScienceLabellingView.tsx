import React from 'react';
import { ScienceLabellingItem, AppSettings } from '../../../types';
import { ScienceDiagram } from './ScienceDiagrams';

interface Props {
  content: ScienceLabellingItem;
  settings: AppSettings;
}

export const ScienceLabellingView: React.FC<Props> = ({ content }) => {
  return (
    <div className="w-full flex flex-col gap-3">
      {/* Word Bank Box */}
      <div className="border-2 border-stone-800 rounded-lg p-2.5 bg-stone-50 text-center">
        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block mb-1">
          Kotak Pilihan Jawapan:
        </span>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {content.wordBank.map((word, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-white border border-stone-400 rounded text-xs font-semibold text-black"
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Vector Diagram with Anchors & Callouts */}
      <ScienceDiagram target={content.target} labels={content.labels} />
    </div>
  );
};
