export function printWorksheet(worksheetTitle?: string, worksheetId?: string): void {
  const originalTitle = document.title;
  if (worksheetTitle && worksheetId) {
    document.title = `JELAS_${worksheetTitle.replace(/\s+/g, '_')}_${worksheetId}`;
  }

  // Ensure window focus is active
  try {
    window.focus();
  } catch (e) {
    console.warn('Could not focus window before print:', e);
  }

  // Allow DOM styles to settle before invoking native print dialog
  setTimeout(() => {
    try {
      window.print();
    } catch (err) {
      console.error('Error invoking window.print():', err);
    } finally {
      setTimeout(() => {
        document.title = originalTitle;
      }, 1000);
    }
  }, 100);
}
