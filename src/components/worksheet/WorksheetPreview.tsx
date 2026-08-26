import React, { useState } from 'react';
import { WorksheetData, AppSettings } from '../../types';
import { WorksheetRenderer } from './WorksheetRenderer';
import { Printer, RefreshCw, ArrowLeft, ZoomIn, ZoomOut, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { printWorksheet } from '../../utils/print';
import { downloadWorksheetAsPdf } from '../../utils/pdfExport';

interface Props {
  worksheet: WorksheetData;
  settings: AppSettings;
  onGenerateAgain: () => void;
  onBack: () => void;
  isGenerating?: boolean;
}

export const WorksheetPreview: React.FC<Props> = ({
  worksheet,
  settings,
  onGenerateAgain,
  onBack,
  isGenerating = false,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copiedId, setCopiedId] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  const handlePrint = () => {
    printWorksheet(worksheet.title, worksheet.id);
  };

  const handleSavePdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfSuccess(false);

    try {
      const success = await downloadWorksheetAsPdf(worksheet, 'a4-printable-document');
      if (success) {
        setPdfSuccess(true);
        setTimeout(() => setPdfSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Error during PDF download:', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(worksheet.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="w-full min-h-screen pb-24 pt-4 px-3 sm:px-6 flex flex-col items-center">
      {/* Top Action Bar (Sticky / prominent) */}
      <div className="no-print w-full max-w-4xl bg-white border border-stone-200 rounded-2xl p-3.5 sm:p-4 mb-6 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-3.5">
        {/* Left: Back & Worksheet Details */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button
            onClick={onBack}
            className="p-2 hover:bg-stone-100 rounded-xl transition-colors text-stone-600 hover:text-stone-900 border border-stone-200"
            title="Kembali ke Menu Utama"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold text-[11px] rounded-full uppercase">
                {worksheet.subject}
              </span>
              <button
                onClick={handleCopyId}
                className="text-[11px] font-mono text-stone-500 hover:text-stone-800 flex items-center gap-1 cursor-pointer transition-colors"
                title="Salin ID Janaan"
              >
                <span>{worksheet.id}</span>
                {copiedId && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            </div>
            <p className="text-xs font-semibold text-stone-800 truncate max-w-[220px] sm:max-w-xs mt-0.5">
              {worksheet.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Primary Actions (Jana Lagi, Cetak, and Simpan PDF) */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full lg:w-auto justify-end">
          {/* Jana Lagi Button */}
          <button
            onClick={onGenerateAgain}
            disabled={isGenerating || isExportingPdf}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs sm:text-sm rounded-xl border border-stone-300 transition-all active:scale-95 disabled:opacity-50"
            title="Jana semula soalan baharu"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>JANA LAGI</span>
          </button>

          {/* Cetak (Native Print Dialog) Button */}
          <button
            onClick={handlePrint}
            disabled={isExportingPdf}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs sm:text-sm rounded-xl border border-stone-300 transition-all active:scale-95 cursor-pointer"
            title="Buka dialog cetak pelayar"
          >
            <Printer className="w-4 h-4 text-stone-600" />
            <span>CETAK</span>
          </button>

          {/* Simpan PDF (Direct File Download) Button */}
          <button
            onClick={handleSavePdf}
            disabled={isExportingPdf}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 cursor-pointer ${
              pdfSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-stone-900 hover:bg-black text-white'
            } disabled:opacity-60`}
            title="Muat turun fail PDF sedia cetak"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-4 h-4 text-amber-300 animate-spin" />
                <span>MENJANA PDF...</span>
              </>
            ) : pdfSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>PDF DIMUAT TURUN</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-amber-300" />
                <span>SIMPAN PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Zoom Toolbar for Screen Preview */}
      <div className="no-print w-full max-w-4xl flex items-center justify-between px-2 mb-3 text-xs text-stone-500 font-medium">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          Pratonton Lembaran Kerja A4 (Sedia Cetak)
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoomLevel(Math.max(50, zoomLevel - 15))}
            className="p-1 rounded bg-stone-200/70 hover:bg-stone-300 text-stone-700 transition-colors"
            title="Kecilkan Pratonton"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] w-10 text-center">{zoomLevel}%</span>
          <button
            onClick={() => setZoomLevel(Math.min(125, zoomLevel + 15))}
            className="p-1 rounded bg-stone-200/70 hover:bg-stone-300 text-stone-700 transition-colors"
            title="Besarkan Pratonton"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* A4 Sheet Container (Screen Scale + Print Direct) */}
      <div className="worksheet-preview-container w-full flex justify-center overflow-x-auto pb-10">
        <div
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="worksheet-zoom-wrapper shadow-xl rounded-sm border border-stone-300 bg-white"
        >
          <WorksheetRenderer worksheet={worksheet} settings={settings} />
        </div>
      </div>
    </div>
  );
};
