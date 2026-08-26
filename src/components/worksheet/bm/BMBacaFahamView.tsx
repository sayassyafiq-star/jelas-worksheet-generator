import React from 'react';
import { BMBacaItem, AppSettings } from '../../../types';

interface Props {
  content: BMBacaItem;
  settings: AppSettings;
}

export const BMBacaFahamView: React.FC<Props> = ({ content, settings }) => {
  const isSpacious = settings.spacing === 'spacious';
  const isLargeAnswer = settings.answerSpace === 'large';
  const lineCount = isLargeAnswer ? 2 : 1;

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* Reading Passage Box */}
      <div className="border-2 border-stone-800 rounded-lg p-3.5 bg-stone-50">
        <h3 className="font-bold text-center text-xs uppercase tracking-wider mb-2 border-b border-stone-300 pb-1 text-black">
          {content.title}
        </h3>
        <div className="text-xs leading-relaxed text-stone-900 space-y-2 text-justify">
          {content.story.split('\n\n').map((para, pIdx) => (
            <p key={pIdx} className="indent-4">
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* 5 Questions Section */}
      <div className="flex flex-col gap-2.5 mt-1">
        <h4 className="font-bold text-xs uppercase tracking-wide border-b border-black pb-1">
          Soalan Pemahaman:
        </h4>
        {content.questions.map((q, idx) => {
          const qNumber = idx + 1;
          return (
            <div key={q.id} className="flex flex-col text-xs pl-1">
              <p className="font-medium text-black">
                <span className="font-bold mr-1">{qNumber}.</span> {q.question}
              </p>
              {/* Lined Writing Space */}
              <div className="pl-4 mt-1 flex flex-col gap-2">
                {Array.from({ length: lineCount }).map((_, lIdx) => (
                  <div key={lIdx} className="w-full h-5 border-b border-stone-400"></div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
