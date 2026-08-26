import React from 'react';
import { WorksheetData, AppSettings } from '../../types';
import { WorksheetHeader, WorksheetFooter } from './WorksheetHeader';

// Math Views
import { MathEquationView } from './math/MathEquationView';
import { MathBentukLazimView } from './math/MathBentukLazimView';
import { MathPolaNomborView } from './math/MathPolaNomborView';

// BM Views
import { BMSusunPerkataanView } from './bm/BMSusunPerkataanView';
import { BMBacaFahamView } from './bm/BMBacaFahamView';
import { BMPilihJawapanView } from './bm/BMPilihJawapanView';
import { BMSalinAyatView } from './bm/BMSalinAyatView';

// Science Views
import { ScienceBacaFahamView } from './science/ScienceBacaFahamView';
import { SciencePilihJawapanView } from './science/SciencePilihJawapanView';
import { ScienceLabellingView } from './science/ScienceLabellingView';
import { SciencePadankanView } from './science/SciencePadankanView';

interface Props {
  worksheet: WorksheetData;
  settings: AppSettings;
}

export const WorksheetRenderer: React.FC<Props> = ({ worksheet, settings }) => {
  // Font settings
  const fontClass =
    settings.font === 'montserrat'
      ? 'font-["Montserrat",sans-serif]'
      : settings.font === 'questrial'
      ? 'font-["Questrial",sans-serif]'
      : 'font-century';

  // Base font size
  const baseTextSize =
    settings.fontSize === 'large'
      ? 'text-base'
      : settings.fontSize === 'small'
      ? 'text-xs'
      : 'text-sm';

  const renderContent = () => {
    switch (worksheet.exerciseType) {
      // Math
      case 'math_ayat':
        return <MathEquationView items={worksheet.content.items} settings={settings} />;
      case 'math_lazim':
        return <MathBentukLazimView items={worksheet.content.items} settings={settings} />;
      case 'math_pola':
        return <MathPolaNomborView items={worksheet.content.items} settings={settings} />;

      // Bahasa Melayu
      case 'bm_susun':
        return <BMSusunPerkataanView items={worksheet.content.items} settings={settings} />;
      case 'bm_baca':
        return <BMBacaFahamView content={worksheet.content} settings={settings} />;
      case 'bm_pilih':
        return <BMPilihJawapanView items={worksheet.content.items} settings={settings} />;
      case 'bm_salin':
        return <BMSalinAyatView items={worksheet.content.items} settings={settings} />;

      // Sains
      case 'sains_baca':
        return <ScienceBacaFahamView content={worksheet.content} settings={settings} />;
      case 'sains_pilih':
        return <SciencePilihJawapanView items={worksheet.content.items} settings={settings} />;
      case 'sains_label':
        return <ScienceLabellingView content={worksheet.content} settings={settings} />;
      case 'sains_padan':
        return <SciencePadankanView content={worksheet.content} settings={settings} />;

      default:
        return <div>Tiada kandungan latihan.</div>;
    }
  };

  return (
    <div
      id="a4-printable-document"
      className={`printable-worksheet ${fontClass} ${baseTextSize} bg-white text-black flex flex-col justify-between`}
      style={{
        boxSizing: 'border-box',
        width: '210mm',
        minHeight: '296mm',
        maxHeight: '297mm',
        padding: '14mm 16mm',
      }}
    >
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <WorksheetHeader worksheet={worksheet} settings={settings} />

        {/* Dynamic Exercise Body */}
        <div className="flex-1 flex flex-col justify-start my-auto">
          {renderContent()}
        </div>
      </div>

      {/* Footer with Generation ID */}
      <WorksheetFooter
        worksheetId={worksheet.id}
        showId={settings.showGenerationId}
      />
    </div>
  );
};
