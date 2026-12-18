import { lazy, Suspense, useEffect, useState } from 'react';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { TopBar } from './components/TopBar';
import { HISTORICAL_PREFACE, LETTER_SECTIONS } from './data/letter53Data';
import { getUiText } from './data/uiStrings';
import { AppView, Language, ReadingPreferences } from './types/letter';

const PREFS_STORAGE_KEY = 'treasure_reading_prefs_v1';
const LANG_STORAGE_KEY = 'treasure_lang_v1';
const LAST_SECTION_STORAGE_KEY = 'treasure_last_section_v1';

const OverviewDashboard = lazy(() =>
  import('./components/OverviewDashboard').then((module) => ({ default: module.OverviewDashboard }))
);
const DailyWisdomStudio = lazy(() =>
  import('./components/DailyWisdomStudio').then((module) => ({ default: module.DailyWisdomStudio }))
);
const LetterReader = lazy(() =>
  import('./components/LetterReader').then((module) => ({ default: module.LetterReader }))
);
const MentalModelsLab = lazy(() =>
  import('./components/MentalModelsLab').then((module) => ({ default: module.MentalModelsLab }))
);
const NetworkAndMindMap = lazy(() =>
  import('./components/NetworkAndMindMap').then((module) => ({ default: module.NetworkAndMindMap }))
);

const DEFAULT_PREFERENCES: ReadingPreferences = {
  fontId: 'source-serif',
  urduFontId: 'jameel-noori',
  fontSize: 'large',
  lineSpacing: 'relaxed',
  contrast: 'alabaster'
};

const FONT_STACKS: Record<ReadingPreferences['fontId'], string> = {
  'source-serif': '"Source Serif 4", Georgia, serif',
  'plus-jakarta': '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  atkinson: '"Atkinson Hyperlegible", system-ui, -apple-system, sans-serif',
  lora: '"Lora", Georgia, serif'
};

const URDU_FONT_STACKS: Record<ReadingPreferences['urduFontId'], string> = {
  'jameel-noori': '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif',
  'mehr-nastaliq': '"Mehr Nastaliq", "Noto Nastaliq Urdu", serif',
  'noto-nastaliq': '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", serif'
};

const SIZE_MAP: Record<ReadingPreferences['fontSize'], string> = {
  standard: '16px',
  large: '18px',
  xlarge: '21px',
  jumbo: '24px'
};

const LEADING_MAP: Record<ReadingPreferences['lineSpacing'], string> = {
  comfortable: '1.6',
  relaxed: '1.8',
  wide: '2.05'
};

const URDU_LEADING_MAP: Record<ReadingPreferences['lineSpacing'], string> = {
  comfortable: '2.25',
  relaxed: '2.5',
  wide: '2.85'
};

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LAST_SECTION_STORAGE_KEY);
      return saved && LETTER_SECTIONS.some((section) => section.id === saved) ? saved : 'sec-01';
    } catch {
      return 'sec-01';
    }
  });
  const [highlightQuery, setHighlightQuery] = useState<string>('');
  const [accessibilityOpen, setAccessibilityOpen] = useState<boolean>(false);

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const [preferences, setPreferences] = useState<ReadingPreferences>(() => {
    try {
      const saved = localStorage.getItem(PREFS_STORAGE_KEY);
      return saved ? { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ur' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-reading', FONT_STACKS[preferences.fontId] || FONT_STACKS['source-serif']);
    root.style.setProperty('--font-urdu', URDU_FONT_STACKS[preferences.urduFontId] || URDU_FONT_STACKS['jameel-noori']);
    root.style.setProperty('--reading-size', SIZE_MAP[preferences.fontSize]);
    root.style.setProperty('--reading-leading', LEADING_MAP[preferences.lineSpacing]);
    root.style.setProperty('--urdu-leading', URDU_LEADING_MAP[preferences.lineSpacing]);

    root.classList.remove('contrast-pure', 'contrast-high');
    if (preferences.contrast === 'pure') root.classList.add('contrast-pure');
    if (preferences.contrast === 'high') root.classList.add('contrast-high');

    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(LAST_SECTION_STORAGE_KEY, activeSectionId);
    } catch {
      // Ignore storage errors
    }
  }, [activeSectionId]);

  const handleChangeLanguage = (nextLang: Language) => {
    if (nextLang !== language) {
      setHighlightQuery('');
      setLanguage(nextLang);
    }
  };

  const handleNavigateView = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchKeywordInReader = (keyword: string) => {
    setHighlightQuery(keyword);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ui = getUiText(language);

  return (
    <div className="flex min-h-screen flex-col" dir={language === 'ur' ? 'rtl' : 'ltr'}>
      <TopBar
        activeView={activeView}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        onNavigate={handleNavigateView}
        onOpenAccessibility={() => setAccessibilityOpen(true)}
      />

      <div className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1600px] px-4 py-10 text-center text-sm text-zinc-600" role="status">
              {language === 'ur' ? 'صفحہ لوڈ ہو رہا ہے…' : 'Loading this section…'}
            </div>
          }
        >
          {activeView === 'overview' && (
            <OverviewDashboard
              language={language}
              lastReadSectionId={activeSectionId}
              onNavigateToSection={handleNavigateToSection}
              onNavigateView={handleNavigateView}
              onSearchKeywordInReader={handleSearchKeywordInReader}
            />
          )}

          {activeView === 'network' && (
            <NetworkAndMindMap
              language={language}
              onNavigateToSection={handleNavigateToSection}
            />
          )}

          {activeView === 'models' && (
            <MentalModelsLab
              language={language}
              onNavigateToSection={handleNavigateToSection}
            />
          )}

          {activeView === 'reader' && (
            <LetterReader
              language={language}
              activeSectionId={activeSectionId}
              onSelectSection={handleSelectSection}
              highlightQuery={highlightQuery}
              onChangeHighlightQuery={setHighlightQuery}
            />
          )}

          {activeView === 'practice' && (
            <DailyWisdomStudio
              language={language}
              onNavigateToSection={handleNavigateToSection}
            />
          )}
        </Suspense>
      </div>

      <footer
        className="mt-12 border-t py-6 text-xs"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)'
        }}
      >
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8 2xl:px-10">
          <div>{ui.footerTitle}</div>
          <div className="flex items-center gap-5">
            <a
              href={HISTORICAL_PREFACE.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-900 hover:underline"
            >
              {ui.sourcePdfLink}
            </a>
            <button
              type="button"
              onClick={() => setAccessibilityOpen(true)}
              className="font-medium hover:text-zinc-900 hover:underline"
            >
              {ui.fontSettingsLink}
            </button>
          </div>
        </div>
      </footer>

      <AccessibilityDrawer
        open={accessibilityOpen}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        preferences={preferences}
        onChange={setPreferences}
        onReset={() => setPreferences(DEFAULT_PREFERENCES)}
        onClose={() => setAccessibilityOpen(false)}
      />
    </div>
  );
}
