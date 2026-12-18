export type Language = 'en' | 'ur';
export type FontOptionId = 'source-serif' | 'plus-jakarta' | 'lora' | 'atkinson';
export type UrduFontOptionId = 'jameel-noori' | 'mehr-nastaliq' | 'noto-nastaliq';
export type FontSizePreset = 'standard' | 'large' | 'xlarge' | 'jumbo';
export type LineSpacingPreset = 'comfortable' | 'relaxed' | 'wide';
export type ContrastPreset = 'alabaster' | 'pure' | 'high';

export interface ReadingPreferences {
  fontId: FontOptionId;
  urduFontId: UrduFontOptionId;
  fontSize: FontSizePreset;
  lineSpacing: LineSpacingPreset;
  contrast: ContrastPreset;
}

export type AppView = 'overview' | 'network' | 'models' | 'reader' | 'practice';

export type SentimentDimension =
  | 'compassion'
  | 'accountability'
  | 'pragmatism'
  | 'humility'
  | 'vigilance';

export interface SentimentScores {
  compassion: number; // 0-100: Mercy, love, tenderness, care for weak
  accountability: number; // 0-100: Justice, moral duty, reckoning before God & people
  pragmatism: number; // 0-100: Administrative order, fiscal policy, meritocracy
  humility: number; // 0-100: Self-restraint, awe of Divine majesty, avoiding pride
  vigilance: number; // 0-100: Guarding against corruption, flattery, enemy deceit
  dominantTone: string;
  polarityBalance: number; // -100 (cautionary warning) to +100 (affirming exhortation)
}

export interface LetterSection {
  id: string;
  order: number;
  title: string;
  kicker: string;
  pdfPages: string;
  paragraphs: string[];
  themes: string[];
  keywords: string[];
  stakeholders: string[];
  pullQuote: string;
  sentiment: SentimentScores;
  modernContext: {
    domain: 'Leadership & Management' | 'Civic & Public Policy' | 'Personal Ethics' | 'Strategy & Diplomacy';
    insight: string;
    contrastMistake: string;
  };
  dailyApplication: {
    title: string;
    action: string;
    reflectionPrompt: string;
  };
}

export type ConceptCategory = 'virtue' | 'institution' | 'stakeholder' | 'hazard' | 'practice';

export interface ConceptNode {
  id: string;
  label: string;
  category: ConceptCategory;
  summary: string;
  sectionIds: string[];
  centrality: number; // 1-100
  x?: number;
  y?: number;
}

export interface ConceptEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  strength: number; // 1-3
  quote: string;
  sectionId: string;
}

export interface MindMapNode {
  id: string;
  title: string;
  subtitle: string;
  pillarColor: 'lapis' | 'emerald' | 'amber' | 'slate' | 'crimson';
  sectionIds: string[];
  modernTakeaway: string;
  dailyHabit: string;
  children?: MindMapNode[];
}

export interface MentalModel {
  id: string;
  title: string;
  subtitle: string;
  sectionRefs: string[];
  corePrinciple: string;
  sourceQuote: string;
  steps: {
    label: string;
    mechanism: string;
    failureMode: string;
  }[];
  modernParallel: string;
}

export interface DailyHabit {
  id: string;
  title: string;
  category: 'Self-Mastery' | 'Leadership & Work' | 'Social Equity' | 'Communication';
  frequency: 'Daily Morning' | 'During Work' | 'Daily Evening' | 'Weekly Review';
  sectionId: string;
  sectionLabel: string;
  anchorQuote: string;
  concretePractice: string;
  modernContext: string;
}

export interface ArabicSectionContent {
  sectionId: string;
  arabicTitle: string;
  arabicPreamble?: string;
  arabicParagraphs: string[];
  editionNoteEn: string;
  editionNoteUr: string;
}

export interface ArabicRootTerm {
  id: string;
  arabic: string;
  transliteration: string;
  rootLetters: string;
  englishTranslation: string;
  urduMeaning: string;
  nuanceEn: string;
  nuanceUr: string;
  sectionId: string;
}

export type AgeLensLevel = 'kids' | 'youth' | 'builder' | 'scholar';

export interface SectionAgeLenses {
  sectionId: string;
  kidsEn: string;
  kidsUr: string;
  youthEn: string;
  youthUr: string;
  builderEn: string;
  builderUr: string;
  scholarEn: string;
  scholarUr: string;
}

export interface HistoricalMilestone {
  id: string;
  dateLabelEn: string;
  dateLabelUr: string;
  titleEn: string;
  titleUr: string;
  crisisTriggerEn: string;
  crisisTriggerUr: string;
  letterResponseEn: string;
  letterResponseUr: string;
  sectionId: string;
}

export interface ThinkerComparison {
  id: string;
  dimensionEn: string;
  dimensionUr: string;
  imamAliEn: string;
  imamAliUr: string;
  machiavelliEn: string;
  machiavelliUr: string;
  aristotleKautilyaEn: string;
  aristotleKautilyaUr: string;
  sectionId: string;
}

export interface RhetoricalStage {
  id: string;
  order: number;
  titleEn: string;
  titleUr: string;
  rhetoricalMoveEn: string;
  rhetoricalMoveUr: string;
  innerHabitEn: string;
  innerHabitUr: string;
  institutionalMechanismEn: string;
  institutionalMechanismUr: string;
  civicOutcomeEn: string;
  civicOutcomeUr: string;
  failureModeEn: string;
  failureModeUr: string;
  sectionIds: string[];
}

export interface CrisisChoice {
  id: string;
  labelEn: string;
  labelUr: string;
  outcomeTone: 'optimal' | 'mixed' | 'failure';
  immediateImpactEn: string;
  immediateImpactUr: string;
  secondOrderEn: string;
  secondOrderUr: string;
  citationArabic: string;
  citationEn: string;
  citationUr: string;
  sectionId: string;
}

export interface CrisisScenario {
  id: string;
  track: 'civic' | 'workplace' | 'everyday';
  titleEn: string;
  titleUr: string;
  settingEn: string;
  settingUr: string;
  dilemmaEn: string;
  dilemmaUr: string;
  choices: CrisisChoice[];
}

export interface DiagnosticItem {
  id: string;
  pillarEn: string;
  pillarUr: string;
  promptEn: string;
  promptUr: string;
  lowScoreWarningEn: string;
  lowScoreWarningUr: string;
  sectionId: string;
}

export interface RecallChallenge {
  id: string;
  scenarioEn: string;
  scenarioUr: string;
  questionEn: string;
  questionUr: string;
  options: {
    id: string;
    textEn: string;
    textUr: string;
    isCorrect: boolean;
  }[];
  explanationEn: string;
  explanationUr: string;
  sectionId: string;
}

export interface DiscussionKit {
  id: string;
  titleEn: string;
  titleUr: string;
  durationLabelEn: string;
  durationLabelUr: string;
  anchorQuoteEn: string;
  anchorQuoteUr: string;
  anchorArabic: string;
  promptsEn: string[];
  promptsUr: string[];
  weeklyPledgeEn: string;
  weeklyPledgeUr: string;
  sectionId: string;
}

