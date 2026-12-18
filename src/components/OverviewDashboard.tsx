import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
  Sparkles
} from 'lucide-react';
import { HISTORICAL_PREFACE, LETTER_SECTIONS } from '../data/letter53Data';
import { HISTORICAL_PREFACE_UR, LETTER_SECTIONS_UR } from '../data/letter53Urdu';
import {
  computeCoOccurrenceMatrix,
  computeKeywordStats,
  getCorpusMetrics
} from '../data/analyticsModel';
import {
  computeCoOccurrenceMatrixUr,
  computeKeywordStatsUr
} from '../data/analyticsUrdu';
import { getUiText } from '../data/uiStrings';
import {
  HISTORICAL_MILESTONES,
  RHETORICAL_STAGES,
  THINKER_COMPARISONS
} from '../data/pedagogyOverviewData';
import { AppView, Language, SentimentDimension } from '../types/letter';

interface OverviewDashboardProps {
  language: Language;
  lastReadSectionId: string;
  onNavigateToSection: (sectionId: string) => void;
  onNavigateView: (view: AppView) => void;
  onSearchKeywordInReader: (keyword: string) => void;
}

const DIMENSION_META: {
  key: SentimentDimension;
  labelEn: string;
  labelUr: string;
  color: string;
}[] = [
  { key: 'compassion', labelEn: 'Compassion & Mercy', labelUr: 'شفقت اور رحم', color: '#047857' },
  { key: 'accountability', labelEn: 'Moral Accountability', labelUr: 'اخلاقی جوابدہی', color: '#1e3a8a' },
  { key: 'pragmatism', labelEn: 'Institutional Pragmatism', labelUr: 'انتظامی حکمت', color: '#b45309' },
  { key: 'humility', labelEn: 'Spiritual Humility', labelUr: 'روحانی عاجزی', color: '#0f766e' },
  { key: 'vigilance', labelEn: 'Vigilant Warning', labelUr: 'بیدار تنبیہ', color: '#b91c1c' }
];

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  language,
  lastReadSectionId,
  onNavigateToSection,
  onNavigateView,
  onSearchKeywordInReader
}) => {
  const isUrdu = language === 'ur';
  const ui = getUiText(language);
  const sections = isUrdu ? LETTER_SECTIONS_UR : LETTER_SECTIONS;
  const preface = isUrdu ? HISTORICAL_PREFACE_UR : HISTORICAL_PREFACE;
  const lastReadSection = sections.find((section) => section.id === lastReadSectionId);

  const [overviewTab, setOverviewTab] = useState<'analytics' | 'history' | 'rhetoric'>('analytics');
  const [selectedStageId, setSelectedStageId] = useState<string>('stage-1');
  const [selectedSectionIdx, setSelectedSectionIdx] = useState<number>(3);
  const [activeDimensions, setActiveDimensions] = useState<SentimentDimension[]>([
    'compassion',
    'accountability',
    'pragmatism',
    'vigilance'
  ]);
  const [keywordFilter, setKeywordFilter] = useState<'All' | 'Virtue' | 'Governance' | 'Society' | 'Caution'>('All');
  const [hoveredCell, setHoveredCell] = useState<{ row: string; col: string; count: number } | null>(null);

  const metrics = useMemo(() => getCorpusMetrics(sections), [sections]);
  const keywordStats = useMemo(
    () => (isUrdu ? computeKeywordStatsUr(LETTER_SECTIONS_UR) : computeKeywordStats(LETTER_SECTIONS)),
    [isUrdu]
  );
  const coMatrix = useMemo(
    () => (isUrdu ? computeCoOccurrenceMatrixUr(LETTER_SECTIONS_UR) : computeCoOccurrenceMatrix(LETTER_SECTIONS)),
    [isUrdu]
  );

  const filteredKeywords = useMemo(() => {
    if (keywordFilter === 'All') return keywordStats;
    return keywordStats.filter((k) => k.category === keywordFilter);
  }, [keywordStats, keywordFilter]);

  const maxKeywordCount = useMemo(
    () => Math.max(...keywordStats.map((k) => k.occurrences), 1),
    [keywordStats]
  );

  const activeSection = sections[selectedSectionIdx] || sections[0];
  const ArrowIcon = isUrdu ? ArrowLeft : ArrowRight;

  const toggleDimension = (dim: SentimentDimension) => {
    setActiveDimensions((prev) => {
      if (prev.includes(dim)) {
        return prev.length > 1 ? prev.filter((d) => d !== dim) : prev;
      }
      return [...prev, dim];
    });
  };

  const svgW = 780;
  const svgH = 290;
  const padL = 44;
  const padR = 24;
  const padT = 24;
  const padB = 38;
  const innerW = svgW - padL - padR;
  const innerH = svgH - padT - padB;

  const xForIdx = (i: number) =>
    padL + (i / (sections.length - 1)) * innerW;
  const yForVal = (val: number) =>
    padT + ((100 - val) / 100) * innerH;

  const categoryLabels: Record<'All' | 'Virtue' | 'Governance' | 'Society' | 'Caution', string> = {
    All: isUrdu ? 'سب' : 'All',
    Virtue: isUrdu ? 'اخلاقیات' : 'Virtue',
    Governance: isUrdu ? 'حکمرانی' : 'Governance',
    Society: isUrdu ? 'معاشرہ' : 'Society',
    Caution: isUrdu ? 'تنبیہ' : 'Caution'
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-10 lg:px-8 2xl:px-10">
      {/* Hero Editorial Composition */}
      <section
        className="rounded-2xl border p-5 sm:p-8 lg:p-10"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div
          className="mb-6 inline-flex min-h-10 items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-950"
          role="note"
        >
          {ui.projectCredit}
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              <span>{preface.author}</span>
              <span aria-hidden="true">·</span>
              <span>{isUrdu ? 'نہج البلاغہ خط نمبر ۵۳' : 'Letter 53 (Nahj al-Balagha)'}</span>
              <span aria-hidden="true">·</span>
              <span>{preface.translator}</span>
            </div>

            <h1 className="font-display headline-balance mt-3 text-2xl font-semibold tracking-tight sm:text-4xl xl:text-5xl">
              {isUrdu
                ? 'عادلانہ قیادت اور طرزِ حکمرانی کا تجزیاتی مرقع'
                : 'An Analytical Atlas of Ethical Leadership & Governance'}
            </h1>

            <p className="font-reading mt-4 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'حضرت امام علیؑ کے گورنرِ مصر مالک اشترؒ کے نام ساتویں صدی کے اس تاریخی عہد نامے کے جذباتی اتار چڑھاؤ، تصوراتی نیٹ ورک، فکری ماڈلز، مالی جوابدہی اور روزمرہ عملی حکمت کا گہرا مطالعہ کیجیے۔'
                : 'Explore the emotional cadence, conceptual network, strategic mental models, fiscal accountability, and daily practical habits woven through Imam Ali’s 7th-century charter to Malik al-Ashtar, Governor of Egypt.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span
                className="inline-flex min-h-8 items-center rounded-full border border-amber-200 bg-amber-50 px-3 font-semibold text-amber-900"
                role="status"
              >
                {ui.workInProgress}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateToSection('sec-01')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isUrdu ? 'مکمل تشریحی خط پڑھیں' : 'Read Annotated Letter'}</span>
              </button>

              {lastReadSection && lastReadSection.id !== 'sec-01' && (
                <button
                  type="button"
                  onClick={() => onNavigateToSection(lastReadSection.id)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-50 whitespace-nowrap"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isUrdu
                      ? `مطالعہ جاری رکھیں · باب ${lastReadSection.order}`
                      : `Continue reading · Section ${lastReadSection.order}`}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigateView('network')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-50 whitespace-nowrap"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)'
                }}
              >
                <Compass className="h-4 w-4 text-blue-900 shrink-0" aria-hidden="true" />
                <span>{isUrdu ? 'تصوراتی نیٹ ورک دیکھیں' : 'Explore Concept Network'}</span>
              </button>

              <a
                href={preface.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-blue-900 underline-offset-4 hover:underline whitespace-nowrap"
              >
                <span>{isUrdu ? 'اصل پی ڈی ایف' : 'Source PDF'}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Curatorial Pull Quote */}
          <div
            className="rounded-xl border p-6 lg:col-span-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isUrdu ? 'مرکزی اصول · صفحہ ۳' : 'Central Axiom · Page 3'}
            </p>
            <blockquote className="font-display mt-3 text-xl italic">
              {isUrdu
                ? '”پس سب سے قیمتی خزانہ جس کی تم آرزو کرو وہ اعمالِ صالحہ کا خزانہ ہونا چاہیے۔“'
                : '“Hence the richest treasure that you may covet would be the treasure of good deeds.”'}
            </blockquote>
            <div className="mt-4 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
              {preface.notes[2]}
            </div>
          </div>
        </div>

        {/* 4-Column Quantitative Corpus Strip */}
        <div
          className="mt-8 grid grid-cols-2 gap-4 border-t pt-6 sm:grid-cols-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <div className="font-mono-tabular text-2xl font-semibold sm:text-3xl">
              {metrics.sectionCount}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu ? 'تجزیاتی ابواب' : 'Analytical Chapters'}
            </div>
          </div>
          <div>
            <div className="font-mono-tabular text-2xl font-semibold sm:text-3xl">
              {metrics.totalWords.toLocaleString()}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu ? 'الفاظ کا تجزیہ' : 'Words Analyzed'}
            </div>
          </div>
          <div>
            <div className="font-mono-tabular text-2xl font-semibold sm:text-3xl">
              {metrics.conceptCount} <span className="text-base font-normal text-zinc-400">/ {metrics.edgeCount}</span>
            </div>
            <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu ? 'تصورات اور روابط' : 'Concepts & Links'}
            </div>
          </div>
          <div>
            <div className="font-mono-tabular text-2xl font-semibold sm:text-3xl">
              {metrics.dailyHabitCount}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu ? 'روزمرہ عملی عادات' : 'Daily Routine Practices'}
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Sub-Navigation Strip */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setOverviewTab('analytics')}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              overviewTab === 'analytics'
                ? 'bg-blue-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            {isUrdu ? 'جذباتی گراف اور الفاظ کا تجزیہ' : 'Sentiment & Keyword Analytics'}
          </button>
          <button
            type="button"
            onClick={() => setOverviewTab('history')}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              overviewTab === 'history'
                ? 'bg-blue-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            {isUrdu ? 'تاریخی پس منظر اور عالمی تقابل' : 'Egypt 658 CE Crisis & Thinker Contrast'}
          </button>
          <button
            type="button"
            onClick={() => setOverviewTab('rhetoric')}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              overviewTab === 'rhetoric'
                ? 'bg-blue-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            {isUrdu ? '۵ مراحل کا خطیبانہ اور سببی ڈھانچہ' : '5-Stage Rhetorical & Causal Arc'}
          </button>
        </div>
      </div>

      {overviewTab === 'history' && (
        <div className="space-y-10">
          {/* Historical Crisis Timeline (Egypt 38 AH / 658 CE) */}
          <section
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
              <h2 className="font-display text-2xl font-semibold">
                {isUrdu
                  ? '۰۱۔ مصر ۳۸ ہجری / ۶۵۸ء کا بحران اور خط کے اسباب'
                  : '01. Why Every Paragraph Exists: The Egypt Crisis of 38 AH / 658 CE'}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'یہ خط کسی بند کمرے کی مجرد تحریر نہیں بلکہ شدید سیاسی بدامنی، قحط کے خطرے اور باغیانہ کشمکش کے درمیان گورنر کے لیے ہنگامی دستوری ہدایت نامہ ہے۔'
                  : 'Letter 53 was not written in a vacuum—it was an emergency operational charter for a fractured province reeling from political assassination, tax exhaustion, and border tension.'}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {HISTORICAL_MILESTONES.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border p-5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <div>
                    <div className="text-xs font-semibold text-blue-900">
                      {isUrdu ? item.dateLabelUr : item.dateLabelEn}
                    </div>
                    <h3 className="font-display mt-1.5 text-lg font-semibold">
                      {isUrdu ? item.titleUr : item.titleEn}
                    </h3>
                    <p className="mt-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <strong className="text-amber-800">
                        {isUrdu ? 'زمینی بحران: ' : 'Ground Crisis: '}
                      </strong>
                      {isUrdu ? item.crisisTriggerUr : item.crisisTriggerEn}
                    </p>
                    <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <strong className="text-emerald-800">
                        {isUrdu ? 'خط ۵۳ کا حل: ' : 'Letter 53 Response: '}
                      </strong>
                      {isUrdu ? item.letterResponseUr : item.letterResponseEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateToSection(item.sectionId)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline self-start"
                  >
                    <span>
                      {isUrdu
                        ? `متعلقہ باب (${item.sectionId.replace('sec-', '')}) پڑھیں`
                        : `Read Section ${item.sectionId.replace('sec-', '')}`}
                    </span>
                    <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Cross-Civilizational Political Philosophy Contrast */}
          <section
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
              <h2 className="font-display text-2xl font-semibold">
                {isUrdu
                  ? '۰۲۔ تقابلی سیاسی حکمت: امام علیؑ بمقابلہ میکیاولی، ارسطو اور کوٹلیہ'
                  : '02. Cross-Civilizational Contrast: Imam Ali vs. Machiavelli, Aristotle & Kautilya'}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'دیکھیے کس طرح خط ۵۳ طاقت پرستی اور خوف کی سیاست کو مسترد کر کے اخلاقی جواز، شفافیت اور عوامی بھلائی کو ریاستی بقا کی اصل بنیاد ثابت کرتا ہے۔'
                  : 'See where Letter 53 directly inverts coercive realpolitik (The Prince) and dialogues with classical Mediterranean and South Asian treatises (Politics & Arthashastra).'}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {THINKER_COMPARISONS.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-hairline)' }}>
                    <h3 className="font-display text-lg font-semibold">
                      {isUrdu ? row.dimensionUr : row.dimensionEn}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigateToSection(row.sectionId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                    >
                      <span>{isUrdu ? 'ماخذ دیکھیں' : 'Jump to Source'}</span>
                      <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <div className="rounded-lg border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-emerald-800">
                        {isUrdu ? 'امام علیؑ (خط ۵۳ · ۶۵۸ء)' : 'Imam Ali (Letter 53 · 658 CE)'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-primary)' }}>
                        {isUrdu ? row.imamAliUr : row.imamAliEn}
                      </p>
                    </div>
                    <div className="rounded-lg border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-red-700">
                        {isUrdu ? 'نیکولو میکیاولی (دی پرنس · ۱۵۱۳ء)' : 'Niccolò Machiavelli (The Prince · 1513)'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? row.machiavelliUr : row.machiavelliEn}
                      </p>
                    </div>
                    <div className="rounded-lg border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-blue-900">
                        {isUrdu ? 'ارسطو اور کوٹلیہ (قدیم کلاسیکی روایت)' : 'Aristotle & Kautilya (Classical Parallel)'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? row.aristotleKautilyaUr : row.aristotleKautilyaEn}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {overviewTab === 'rhetoric' && (
        <section
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div className="border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
            <h2 className="font-display text-2xl font-semibold">
              {isUrdu
                ? 'خط کی پانچ مرحلہ وار نفسیاتی و سببی ترتیب (اگر یہ کریں تو یہ نتیجہ نکلے گا)'
                : 'The 5-Stage Rhetorical Blueprint & If–Then Causal Chains'}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'دیکھیے امام علیؑ کس طرح قاری کو ذاتی آئینے سے شروع کر کے ادارہ جاتی ڈھانچے، کھلی سماعت اور ابدی جوابدہی تک مرحلہ وار لے جاتے ہیں۔ کسی بھی مرحلے پر کلک کریں۔'
                : 'Trace how Imam Ali sequences persuasion deliberately—from internal self-restraint to structural institutions, open access, and ultimate accountability.'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {RHETORICAL_STAGES.map((st) => {
                const active = st.id === selectedStageId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStageId(st.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-start transition-colors ${
                      active
                        ? 'border-blue-900 bg-blue-50/70 font-semibold text-blue-950'
                        : 'hover:bg-zinc-50'
                    }`}
                    style={{
                      borderColor: active ? undefined : 'var(--border-hairline)'
                    }}
                  >
                    <span className="text-sm">{isUrdu ? st.titleUr : st.titleEn}</span>
                    <ArrowIcon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-blue-900' : 'text-zinc-300'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {(() => {
              const stage =
                RHETORICAL_STAGES.find((s) => s.id === selectedStageId) || RHETORICAL_STAGES[0];
              return (
                <div
                  className="rounded-xl border p-6 lg:col-span-7"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <h3 className="font-display text-2xl font-semibold">
                    {isUrdu ? stage.titleUr : stage.titleEn}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu ? stage.rhetoricalMoveUr : stage.rhetoricalMoveEn}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-blue-900">
                        {isUrdu ? '۱۔ باطنی عادت (سبب)' : '1. Inner Psychological Habit'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? stage.innerHabitUr : stage.innerHabitEn}
                      </p>
                    </div>
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-emerald-800">
                        {isUrdu ? '۲۔ ادارہ جاتی طریقۂ کار' : '2. Institutional Mechanism'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? stage.institutionalMechanismUr : stage.institutionalMechanismEn}
                      </p>
                    </div>
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-zinc-900">
                        {isUrdu ? '۳۔ متوقع شہری نتیجہ' : '3. Civic Outcome'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? stage.civicOutcomeUr : stage.civicOutcomeEn}
                      </p>
                    </div>
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-red-700">
                        {isUrdu ? '۴۔ اگر نظر انداز ہو (تباہی)' : '4. Collapse If Ignored'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? stage.failureModeUr : stage.failureModeEn}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {stage.sectionIds.map((sid) => (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => onNavigateToSection(sid)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium hover:border-blue-800 hover:text-blue-900"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <span>
                          {isUrdu
                            ? `باب ${sid.replace('sec-', '')}`
                            : `Section ${sid.replace('sec-', '')}`}
                        </span>
                        <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {overviewTab === 'analytics' && (
      <React.Fragment>
      {/* Interactive Sentiment & Rhetorical Arc */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-col gap-4 border-b pb-5 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="font-display text-2xl font-semibold">
              {isUrdu
                ? '۰۱۔ خط میں جذباتی اور خطیبانہ اتار چڑھاؤ کا گراف'
                : '01. Sentiment & Rhetorical Trajectory Across the Letter'}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'دیکھیے امام علیؑ کس طرح تمام ۱۴ ابواب میں شفقت، جوابدہی، انتظامی حکمت اور سخت تنبیہ کے درمیان توازن قائم رکھتے ہیں۔ کسی بھی نقطے پر کلک کریں۔'
                : 'Track how Imam Ali balances tenderness, accountability, institutional pragmatism, and stern warning across all 14 sections. Click any node to inspect the passage.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DIMENSION_META.map((dim) => {
              const active = activeDimensions.includes(dim.key);
              return (
                <button
                  key={dim.key}
                  type="button"
                  onClick={() => toggleDimension(dim.key)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: dim.color }}
                    aria-hidden="true"
                  />
                  <span>{isUrdu ? dim.labelUr : dim.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive SVG Chart (LTR geometry for accurate plotting) */}
          <div className="lg:col-span-7" dir="ltr">
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full min-w-[540px] select-none"
                role="img"
                aria-label="Sentiment trajectory across 14 sections of Letter 53"
              >
                {[0, 25, 50, 75, 100].map((val) => {
                  const y = yForVal(val);
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="#e4e2dc"
                        strokeDasharray={val === 50 ? undefined : '3 3'}
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-zinc-500 text-[11px]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                <line
                  x1={xForIdx(selectedSectionIdx)}
                  x2={xForIdx(selectedSectionIdx)}
                  y1={padT}
                  y2={svgH - padB}
                  stroke="#1e3a8a"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  opacity={0.45}
                />

                {DIMENSION_META.filter((d) => activeDimensions.includes(d.key)).map((dim) => {
                  const points = sections
                    .map((s, i) => `${xForIdx(i)},${yForVal(s.sentiment[dim.key])}`)
                    .join(' ');

                  return (
                    <g key={dim.key}>
                      <polyline
                        fill="none"
                        stroke={dim.color}
                        strokeWidth={2.4}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        points={points}
                      />
                      {sections.map((sec, i) => {
                        const isSelected = i === selectedSectionIdx;
                        return (
                          <circle
                            key={sec.id}
                            cx={xForIdx(i)}
                            cy={yForVal(sec.sentiment[dim.key])}
                            r={isSelected ? 5.5 : 3.5}
                            fill={isSelected ? dim.color : '#ffffff'}
                            stroke={dim.color}
                            strokeWidth={2}
                            className="cursor-pointer transition-transform"
                            onClick={() => setSelectedSectionIdx(i)}
                          />
                        );
                      })}
                    </g>
                  );
                })}

                {sections.map((sec, i) => {
                  const isSelected = i === selectedSectionIdx;
                  return (
                    <g
                      key={sec.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedSectionIdx(i)}
                    >
                      <rect
                        x={xForIdx(i) - 18}
                        y={svgH - padB + 4}
                        width={36}
                        height={24}
                        rx={5}
                        fill={isSelected ? '#1e3a8a' : 'transparent'}
                      />
                      <text
                        x={xForIdx(i)}
                        y={svgH - padB + 20}
                        textAnchor="middle"
                        className={`text-[11px] font-medium ${
                          isSelected ? 'fill-white' : 'fill-zinc-600'
                        }`}
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {String(sec.order).padStart(2, '0')}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)', direction: isUrdu ? 'rtl' : 'ltr' }}>
              <span>{isUrdu ? 'ابواب ۰۱ تا ۱۴ (کسی بھی نمبر یا نقطے پر کلک کریں)' : 'Sections 01–14 (Click any point or number above)'}</span>
              <span className="font-mono-tabular">
                {isUrdu ? `منتخب باب: ${activeSection.order} · ${activeSection.pdfPages}` : `Selected: Section ${String(activeSection.order).padStart(2, '0')} · ${activeSection.pdfPages}`}
              </span>
            </div>
          </div>

          {/* Synchronized Passage Spotlight */}
          <div
            className="flex flex-col justify-between rounded-xl border p-5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>
                  {isUrdu ? `باب ${activeSection.order} · ${activeSection.kicker}` : `Section ${String(activeSection.order).padStart(2, '0')} · ${activeSection.kicker}`}
                </span>
                <span className="font-mono-tabular shrink-0">
                  {isUrdu ? 'توازن' : 'Polarity'} {activeSection.sentiment.polarityBalance > 0 ? '+' : ''}{activeSection.sentiment.polarityBalance}
                </span>
              </div>

              <h3 className="font-display mt-2 text-xl font-semibold">
                {activeSection.title}
              </h3>

              <p className="mt-1 text-xs font-medium text-blue-900">
                {isUrdu ? `اسلوبِ بیان: ${activeSection.sentiment.dominantTone}` : `Tone Profile: ${activeSection.sentiment.dominantTone}`}
              </p>

              <blockquote className="mt-3 border-y py-3 font-reading text-sm italic" style={{ borderColor: 'var(--border-hairline)' }}>
                {isUrdu ? `”${activeSection.pullQuote}“` : `“${activeSection.pullQuote}”`}
              </blockquote>

              <div className="mt-4 space-y-2.5">
                {DIMENSION_META.map((dim) => {
                  const score = activeSection.sentiment[dim.key];
                  return (
                    <div key={dim.key}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{isUrdu ? dim.labelUr : dim.labelEn}</span>
                        <span className="font-mono-tabular font-semibold">{score}/100</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200/80">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{ width: `${score}%`, backgroundColor: dim.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu ? 'جدید تناظر:' : 'Modern lens:'}{' '}
                <strong className="font-semibold">{activeSection.modernContext.domain}</strong>
              </div>
              <button
                type="button"
                onClick={() => onNavigateToSection(activeSection.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline whitespace-nowrap"
              >
                <span>{isUrdu ? 'مکمل باب پڑھیں' : 'Open in Reader'}</span>
                <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Keyword Tracker & Co-Occurrence Matrix */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div
          className="rounded-2xl border p-6 sm:p-7 lg:col-span-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
            <div>
              <h2 className="font-display text-xl font-semibold">
                {isUrdu ? '۰۲۔ کلیدی تصورات اور الفاظ کی کثرت' : '02. Concept & Keyword Frequency'}
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'خط ۵۳ کے متن سے براہِ راست گنے گئے الفاظ۔ مکمل متن میں نمایاں کرنے کے لیے کلک کریں۔'
                  : 'Live occurrences counted directly from Letter 53 text. Click any bar to highlight in Reader.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1">
              {(['All', 'Virtue', 'Governance', 'Society', 'Caution'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setKeywordFilter(cat)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    keywordFilter === cat
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {filteredKeywords.map((item) => {
              const pct = Math.round((item.occurrences / maxKeywordCount) * 100);
              const firstWord = item.term.split(' / ')[0].toLowerCase();
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => onSearchKeywordInReader(firstWord)}
                  className="group block w-full rounded-lg p-2 text-start transition-colors hover:bg-zinc-50"
                >
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium group-hover:text-blue-900">
                      {item.term}
                      <span className="ms-2 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                        · {categoryLabels[item.category]}
                      </span>
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold shrink-0">
                      {isUrdu ? `${item.occurrences} بار · ${item.sectionCount} ابواب` : `${item.occurrences} hits · ${item.sectionCount} sec`}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className="h-full rounded-full bg-blue-900 transition-all duration-200 group-hover:bg-blue-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Concept Co-Occurrence Matrix */}
        <div
          className="rounded-2xl border p-6 sm:p-7 lg:col-span-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div className="border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
            <h2 className="font-display text-xl font-semibold">
              {isUrdu ? '۰۳۔ تصورات کے باہمی اشتراک کا جدول' : '03. Concept Co-Occurrence Matrix'}
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'بنیادی موضوعات کتنی بار ایک ہی باب میں اکٹھے بیان ہوئے ہیں (۱۴ ابواب میں سے)۔'
                : 'How frequently core themes appear together within the same chapters (out of 14 sections).'}
            </p>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="p-2 text-start font-medium text-zinc-500">
                    {isUrdu ? 'تصور' : 'Concept'}
                  </th>
                  {coMatrix.terms.map((col) => (
                    <th key={col} className="p-2 text-center font-medium text-zinc-600 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {coMatrix.terms.map((row) => (
                  <tr key={row} className="border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2 font-semibold text-zinc-800 whitespace-nowrap">{row}</td>
                    {coMatrix.terms.map((col) => {
                      const cell = coMatrix.cells.find(
                        (c) => c.rowTerm === row && c.colTerm === col
                      );
                      const count = cell?.sharedSections ?? 0;
                      const intensity = cell?.strength ?? 0;
                      const isSelf = row === col;
                      return (
                        <td key={`${row}-${col}`} className="p-1 text-center">
                          <div
                            onMouseEnter={() => setHoveredCell({ row, col, count })}
                            onMouseLeave={() => setHoveredCell(null)}
                            className="font-mono-tabular flex h-9 items-center justify-center rounded-md text-xs font-semibold transition-transform hover:scale-105"
                            style={{
                              backgroundColor: isSelf
                                ? '#1e3a8a'
                                : `rgba(30, 58, 138, ${0.07 + intensity * 0.65})`,
                              color: isSelf || intensity > 0.52 ? '#ffffff' : '#18181b'
                            }}
                          >
                            {count}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="mt-4 flex min-h-[46px] items-center justify-between rounded-lg border px-3.5 py-2 text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)'
            }}
          >
            {hoveredCell ? (
              <span>
                {isUrdu ? (
                  <>
                    <strong>{hoveredCell.row}</strong> اور <strong>{hoveredCell.col}</strong> کل ۱۴ میں سے{' '}
                    <strong className="font-mono-tabular">{hoveredCell.count}</strong> ابواب میں اکٹھے آئے ہیں۔
                  </>
                ) : (
                  <>
                    <strong>{hoveredCell.row}</strong> &amp; <strong>{hoveredCell.col}</strong> co-occur in{' '}
                    <strong className="font-mono-tabular">{hoveredCell.count}</strong> of 14 chapters.
                  </>
                )}
              </span>
            ) : (
              <span>
                {isUrdu
                  ? 'کسی بھی خانے پر کرسر لے جا کر دو تصورات کا باہمی اشتراک دیکھیں۔'
                  : 'Hover any matrix cell to inspect thematic co-occurrence across chapters.'}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Navigation Crossroads */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigateView('network')}
          className="flex flex-col justify-between rounded-2xl border p-6 text-start transition-colors hover:bg-white"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div>
            <Layers className="h-5 w-5 text-blue-900" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold">
              {isUrdu ? 'نیٹ ورک گراف اور ذہنی نقشہ' : 'Network Graph & Mind-Map'}
            </h3>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'دیکھیے اخلاقیات، سماجی طبقات، مالی جوابدہی اور انتباہات کس طرح ایک مربوط نظام بناتے ہیں۔'
                : 'Navigate how virtues, societal classes, fiscal transparency, and moral hazards connect across the letter.'}
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-900">
            <span>{isUrdu ? 'انٹرایکٹو نقشے کھولیں' : 'Open Interactive Maps'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateView('models')}
          className="flex flex-col justify-between rounded-2xl border p-6 text-start transition-colors hover:bg-white"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div>
            <Compass className="h-5 w-5 text-emerald-800" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold">
              {isUrdu ? 'فکری ماڈلز اور توازنِ حکومت' : 'Mental Models & Simulators'}
            </h3>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'عوامی جواز اور پیداواری معیشت کے سمیلیٹرز چلائیں، وقت کا چوکھنڈا میٹرکس دیکھیں اور ۱۲ اسٹریٹجک فکری ماڈلز پرکھیں۔'
                : 'Test the legitimacy & soil-flywheel simulators, explore the 4-quadrant timing matrix, 7 classes, and 12 governance models.'}
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800">
            <span>{isUrdu ? 'اسٹریٹجی لیب کھولیں' : 'Open Strategy Lab'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateView('practice')}
          className="flex flex-col justify-between rounded-2xl border p-6 text-start transition-colors hover:bg-white"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)'
          }}
        >
          <div>
            <Sparkles className="h-5 w-5 text-amber-700" aria-hidden="true" />
            <h3 className="font-display mt-3 text-lg font-semibold">
              {isUrdu ? 'جدید تناظر اور روزمرہ عمل' : 'Modern Context & Daily Routine'}
            </h3>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'قدیم حکمتِ عملی کو جدید دفتری قیادت میں ڈھالیں اور ۱۱ روزمرہ اخلاقی عادات کی مشق کریں۔'
                : 'Translate 7th-century governance wisdom into modern workplace leadership and track 11 daily character habits.'}
            </p>
          </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-800">
            <span>{isUrdu ? 'عملی اسٹوڈیو کھولیں' : 'Open Practice Studio'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </button>
      </section>
      </React.Fragment>
      )}
    </div>
  );
};
