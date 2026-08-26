import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { WorksheetData } from '../types';

export interface ExportPdfOptions {
  fileName?: string;
  onProgress?: (progressText: string) => void;
}

/**
 * Clean string for safe cross-platform file naming
 */
export function sanitizeFileName(name: string): string {
  return name
    .replace(/[^\w\s-]/gi, '')
    .trim()
    .replace(/\s+/g, '_');
}

/**
 * Generate a standard filename for the worksheet:
 * e.g. JELAS_Matematik_Operasi-Tambah_JLS-20260825-ABCD.pdf
 */
export function generateWorksheetFileName(worksheet: WorksheetData): string {
  const subject = sanitizeFileName(worksheet.subject);
  const exerciseName = sanitizeFileName(worksheet.subtitle || worksheet.title || worksheet.exerciseType);
  const id = sanitizeFileName(worksheet.id);
  return `JELAS_${subject}_${exerciseName}_${id}.pdf`;
}

/**
 * Sanitize CSS text to replace modern CSS Color 4 functions with standard hex colors
 * preserving semantic contrast (light vs dark vs medium)
 */
function sanitizeCssText(css: string): string {
  return css
    // color-mix(in oklab, ...) or similar transparency mix
    .replace(/color-mix\([^)]+\)/gi, '#fafaf9')
    // oklch with high lightness (>= 0.60) -> light gray / white background
    .replace(/oklch\(\s*(?:0\.[6-9]\d*|1(?:\.0*)?)\s+[^)]+\)/gi, '#f5f5f4')
    // oklch with low lightness (<= 0.40) -> dark charcoal / black
    .replace(/oklch\(\s*0\.[0-3]\d*\s+[^)]+\)/gi, '#1c1917')
    // remaining oklch -> medium gray
    .replace(/oklch\([^)]+\)/gi, '#78716c')
    // oklab with high lightness (>= 0.60) -> light gray
    .replace(/oklab\(\s*(?:0\.[6-9]\d*|1(?:\.0*)?)\s+[^)]+\)/gi, '#f5f5f4')
    // oklab with low lightness (<= 0.40) -> dark charcoal
    .replace(/oklab\(\s*0\.[0-3]\d*\s+[^)]+\)/gi, '#1c1917')
    // remaining oklab -> medium gray
    .replace(/oklab\([^)]+\)/gi, '#78716c')
    // generic lch / lab / color
    .replace(/lch\([^)]+\)/gi, '#78716c')
    .replace(/lab\([^)]+\)/gi, '#78716c')
    .replace(/color\([^)]+\)/gi, '#1c1917');
}

/**
 * Capture the A4 worksheet element and trigger a direct PDF download
 */
export async function downloadWorksheetAsPdf(
  worksheet: WorksheetData,
  elementId: string = 'a4-printable-document'
): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`PDF Export Error: Element #${elementId} not found in DOM`);
    return false;
  }

  try {
    const fileName = generateWorksheetFileName(worksheet);

    // Capture the element to canvas at high DPI (scale 2.5 ~ 240-300 DPI)
    const canvas = await html2canvas(element, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      onclone: (clonedDoc) => {
        try {
          // 1. Sanitize all stylesheet rules in the clone
          const styleTags = clonedDoc.querySelectorAll('style');
          styleTags.forEach((styleTag) => {
            if (styleTag.textContent) {
              styleTag.textContent = sanitizeCssText(styleTag.textContent);
            }
          });

          // 2. Inject explicit PDF print stylesheet to lock layout and colors
          const overrideStyle = clonedDoc.createElement('style');
          overrideStyle.innerHTML = `
            #${elementId} {
              background-color: #ffffff !important;
              color: #000000 !important;
              width: 210mm !important;
              height: 297mm !important;
              min-height: 297mm !important;
              max-height: 297mm !important;
              transform: none !important;
              box-shadow: none !important;
              margin: 0 !important;
              padding: 14mm 16mm !important;
              box-sizing: border-box !important;
            }
            #${elementId} * {
              box-sizing: border-box !important;
            }

            /* Explicit Standard Hex Palette for PDF Export */
            #${elementId} .bg-white { background-color: #ffffff !important; }
            #${elementId} .bg-stone-50 { background-color: #fafaf9 !important; }
            #${elementId} .bg-stone-100 { background-color: #f5f5f4 !important; }
            #${elementId} .bg-stone-200 { background-color: #e7e5e4 !important; }
            #${elementId} .bg-stone-800 { background-color: #292524 !important; }
            #${elementId} .bg-stone-900 { background-color: #1c1917 !important; }
            #${elementId} .bg-black { background-color: #000000 !important; }

            #${elementId} .text-black { color: #000000 !important; }
            #${elementId} .text-white { color: #ffffff !important; }
            #${elementId} .text-stone-900 { color: #1c1917 !important; }
            #${elementId} .text-stone-800 { color: #292524 !important; }
            #${elementId} .text-stone-700 { color: #44403c !important; }
            #${elementId} .text-stone-600 { color: #57534e !important; }
            #${elementId} .text-stone-500 { color: #78716c !important; }
            #${elementId} .text-stone-400 { color: #a8a29e !important; }

            #${elementId} .border-black { border-color: #000000 !important; }
            #${elementId} .border-stone-800 { border-color: #292524 !important; }
            #${elementId} .border-stone-400 { border-color: #a8a29e !important; }
            #${elementId} .border-stone-300 { border-color: #d6d3d1 !important; }
            #${elementId} .border-stone-200 { border-color: #e7e5e4 !important; }
            #${elementId} .border-stone-100 { border-color: #f5f5f4 !important; }
          `;
          clonedDoc.head.appendChild(overrideStyle);

          // 3. Clean any inline style attributes on cloned elements
          const allElements = clonedDoc.querySelectorAll(`#${elementId}, #${elementId} *`);
          allElements.forEach((node) => {
            const htmlNode = node as HTMLElement;
            if (htmlNode.style) {
              const inlineText = htmlNode.getAttribute('style');
              if (inlineText) {
                const cleaned = sanitizeCssText(inlineText);
                if (cleaned !== inlineText) {
                  htmlNode.setAttribute('style', cleaned);
                }
              }
            }
          });
        } catch (e) {
          console.warn('PDF export style sanitization notice:', e);
        }

        const target = clonedDoc.getElementById(elementId);
        if (target) {
          // Reset any CSS transform / zoom on the cloned node
          target.style.transform = 'none';
          target.style.boxShadow = 'none';
          target.style.margin = '0';
          target.style.width = '210mm';
          target.style.height = '297mm';
          target.style.minHeight = '297mm';
          target.style.maxHeight = '297mm';
        }
      },
    });

    // Create A4 portrait PDF document (210mm x 297mm)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);

    // Exact A4 dimensions in mm
    const pdfWidth = 210;
    const pdfHeight = 297;

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    
    // Save/Download to client
    pdf.save(fileName);
    return true;
  } catch (error) {
    console.error('Failed to generate and download PDF:', error);
    return false;
  }
}
