import { AppSettings, WorksheetData } from '../types';

const SETTINGS_KEY = 'jls_app_settings_v1';
const HISTORY_KEY = 'jls_worksheet_history_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  font: 'century',
  fontSize: 'medium',
  spacing: 'comfortable',
  answerSpace: 'standard',
  showGenerationId: true,
};

export function loadSettings(): AppSettings {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Error loading settings from localStorage', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Error saving settings to localStorage', e);
  }
}

export function loadHistory(): WorksheetData[] {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error loading history from localStorage', e);
  }
  return [];
}

export function saveToHistory(worksheet: WorksheetData): WorksheetData[] {
  try {
    const current = loadHistory();
    // Prepend new worksheet and keep max 50 recent records
    const updated = [worksheet, ...current.filter(item => item.id !== worksheet.id)].slice(0, 50);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving worksheet to history', e);
    return [];
  }
}

export function deleteFromHistory(id: string): WorksheetData[] {
  try {
    const current = loadHistory();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error deleting from history', e);
    return [];
  }
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (e) {
    console.error('Error clearing history', e);
  }
}
