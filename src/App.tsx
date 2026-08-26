import React, { useState, useEffect } from 'react';
import {
  Subject,
  ExerciseType,
  WorksheetData,
  AppSettings,
  MathConfig,
  BMConfig,
  ScienceConfig,
  LabellingTarget,
  MatchingTopic,
} from './types';

// Storage Utilities
import {
  loadSettings,
  saveSettings,
  loadHistory,
  saveToHistory,
  deleteFromHistory,
  clearAllHistory,
  DEFAULT_SETTINGS,
} from './utils/storage';

// Generators
import {
  generateMathAyat,
  generateMathBentukLazim,
  generateMathPolaNombor,
} from './generators/mathGenerator';
import {
  generateBMSusunPerkataan,
  generateBMBacaFaham,
  generateBMPilihJawapan,
  generateBMSalinAyat,
} from './generators/bmGenerator';
import {
  generateScienceBacaFaham,
  generateSciencePilihJawapan,
  generateScienceLabelling,
  generateSciencePadankan,
} from './generators/scienceGenerator';

// Components
import { Navbar, NavTab } from './components/nav/Navbar';
import { HomeDashboard, QuickPresetType } from './components/home/HomeDashboard';
import { WorksheetPreview } from './components/worksheet/WorksheetPreview';
import { HistoryView } from './components/history/HistoryView';
import { SettingsView } from './components/settings/SettingsView';
import { ExerciseConfigModal } from './components/config/ExerciseConfigModal';

interface LastGenParams {
  subject: Subject;
  exerciseType: ExerciseType;
  mathConfig?: MathConfig;
  bmConfig?: BMConfig;
  scienceConfig?: ScienceConfig;
}

export function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [history, setHistory] = useState<WorksheetData[]>([]);
  const [activeWorksheet, setActiveWorksheet] = useState<WorksheetData | null>(null);
  const [lastGenParams, setLastGenParams] = useState<LastGenParams | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Config Modal State
  const [configModal, setConfigModal] = useState<{
    isOpen: boolean;
    subject: Subject;
    initialExercise?: ExerciseType;
  }>({
    isOpen: false,
    subject: 'matematik',
  });

  // Load Initial Settings & History on Mount
  useEffect(() => {
    const loadedSettings = loadSettings();
    setSettings(loadedSettings);

    const loadedHist = loadHistory();
    setHistory(loadedHist);
    if (loadedHist.length > 0 && !activeWorksheet) {
      setActiveWorksheet(loadedHist[0]);
    }
  }, []);

  // Update Settings
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  // Generate Engine Dispatcher
  const executeGeneration = (params: LastGenParams) => {
    setIsGenerating(true);
    let newWorksheet: WorksheetData;

    try {
      switch (params.exerciseType) {
        // MATEMATIK
        case 'math_ayat':
          newWorksheet = generateMathAyat(
            params.mathConfig || { operation: 'tambah', level: 'w100' },
            settings
          );
          break;
        case 'math_lazim':
          newWorksheet = generateMathBentukLazim(
            params.mathConfig || { operation: 'tambah', level: 'w100' },
            settings
          );
          break;
        case 'math_pola':
          newWorksheet = generateMathPolaNombor(params.mathConfig, settings);
          break;

        // BAHASA MELAYU
        case 'bm_susun':
          newWorksheet = generateBMSusunPerkataan(settings);
          break;
        case 'bm_baca':
          newWorksheet = generateBMBacaFaham(params.bmConfig);
          break;
        case 'bm_pilih':
          newWorksheet = generateBMPilihJawapan(settings);
          break;
        case 'bm_salin':
          newWorksheet = generateBMSalinAyat(
            params.bmConfig?.sentences && params.bmConfig.sentences.length > 0
              ? params.bmConfig.sentences
              : undefined,
            settings
          );
          break;

        // SAINS
        case 'sains_baca':
          newWorksheet = generateScienceBacaFaham();
          break;
        case 'sains_pilih':
          newWorksheet = generateSciencePilihJawapan(settings);
          break;
        case 'sains_label':
          newWorksheet = generateScienceLabelling(params.scienceConfig?.labellingTarget);
          break;
        case 'sains_padan':
          newWorksheet = generateSciencePadankan(params.scienceConfig?.matchingTopic);
          break;

        default:
          newWorksheet = generateMathAyat({ operation: 'tambah', level: 'w100' }, settings);
      }

      // Save to state and localStorage
      setActiveWorksheet(newWorksheet);
      setLastGenParams(params);
      const updatedHist = saveToHistory(newWorksheet);
      setHistory(updatedHist);
      setCurrentTab('worksheet');
    } catch (err) {
      console.error('Error generating worksheet:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Trigger from modal
  const handleModalGenerate = (payload: {
    subject: Subject;
    exerciseType: ExerciseType;
    mathConfig?: MathConfig;
    bmConfig?: BMConfig;
    scienceConfig?: ScienceConfig;
  }) => {
    executeGeneration(payload);
  };

  // "JANA LAGI" Action
  const handleGenerateAgain = () => {
    if (lastGenParams) {
      executeGeneration(lastGenParams);
    } else if (activeWorksheet) {
      executeGeneration({
        subject: activeWorksheet.subject,
        exerciseType: activeWorksheet.exerciseType,
      });
    }
  };

  // Quick 1-Click Generation Presets
  const handleQuickGenerate = (presetType: QuickPresetType) => {
    switch (presetType) {
      case 'math_tambah':
        executeGeneration({
          subject: 'matematik',
          exerciseType: 'math_ayat',
          mathConfig: { operation: 'tambah', level: 'w100' },
        });
        break;
      case 'math_lazim_tolak':
        executeGeneration({
          subject: 'matematik',
          exerciseType: 'math_lazim',
          mathConfig: { operation: 'tolak', level: 'w100' },
        });
        break;
      case 'math_pola':
        executeGeneration({
          subject: 'matematik',
          exerciseType: 'math_pola',
          mathConfig: { polaDirection: 'menaik', polaDifficulty: 'tahap_1' },
        });
        break;
      case 'bm_baca':
        executeGeneration({
          subject: 'bm',
          exerciseType: 'bm_baca',
        });
        break;
      case 'bm_susun':
        executeGeneration({
          subject: 'bm',
          exerciseType: 'bm_susun',
        });
        break;
      case 'bm_salin':
        executeGeneration({
          subject: 'bm',
          exerciseType: 'bm_salin',
        });
        break;
    }
  };

  // Open Subject / Exercise Modal
  const handleOpenSubjectConfig = (subject: Subject, exerciseType?: ExerciseType) => {
    // Guard against any accidental or legacy science subject invocation in teacher UI
    const safeSubject: Subject = subject === 'matematik' || subject === 'bm' ? subject : 'matematik';
    setConfigModal({
      isOpen: true,
      subject: safeSubject,
      initialExercise: exerciseType,
    });
  };

  // History Actions
  const handleSelectFromHistory = (ws: WorksheetData) => {
    setActiveWorksheet(ws);
    setLastGenParams({
      subject: ws.subject,
      exerciseType: ws.exerciseType,
    });
    setCurrentTab('worksheet');
  };

  const handleDeleteHistory = (id: string) => {
    const updated = deleteFromHistory(id);
    setHistory(updated);
  };

  const handleClearHistory = () => {
    clearAllHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-century selection:bg-amber-200">
      {/* Navigation */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
        hasActiveWorksheet={activeWorksheet !== null}
        historyCount={history.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {currentTab === 'home' && (
          <HomeDashboard
            onSelectSubject={handleOpenSubjectConfig}
            onQuickGenerate={handleQuickGenerate}
          />
        )}

        {currentTab === 'worksheet' && activeWorksheet && (
          <WorksheetPreview
            worksheet={activeWorksheet}
            settings={settings}
            onGenerateAgain={handleGenerateAgain}
            onBack={() => setCurrentTab('home')}
            isGenerating={isGenerating}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            history={history}
            onSelectWorksheet={handleSelectFromHistory}
            onDeleteWorksheet={handleDeleteHistory}
            onClearAll={handleClearHistory}
          />
        )}

        {currentTab === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </main>

      {/* Exercise Configuration Modal */}
      <ExerciseConfigModal
        isOpen={configModal.isOpen}
        onClose={() => setConfigModal({ ...configModal, isOpen: false })}
        selectedSubject={configModal.subject}
        initialExercise={configModal.initialExercise}
        onGenerate={handleModalGenerate}
      />
    </div>
  );
}

export default App;
