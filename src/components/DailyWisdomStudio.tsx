import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  CheckSquare,
  MessageSquareHeart,
  RotateCcw,
  Square,
  XCircle
} from 'lucide-react';
import { DAILY_HABITS } from '../data/analyticsModel';
import { DAILY_HABITS_UR } from '../data/analyticsUrdu';
import { LETTER_SECTIONS } from '../data/letter53Data';
import { LETTER_SECTIONS_UR } from '../data/letter53Urdu';
import { DISCUSSION_KITS, RECALL_CHALLENGES } from '../data/pedagogyStudioData';
import { Language } from '../types/letter';

interface DailyWisdomStudioProps {
  language: Language;
  onNavigateToSection: (sectionId: string) => void;
}

type StudioSubTab = 'habits' | 'recall' | 'roundtable';

const COMPLETED_STORAGE_KEY = 'treasure_completed_habits_v1';
const JOURNAL_STORAGE_KEY = 'treasure_daily_reflection_v1';
const RECALL_ANSWERS_KEY = 'treasure_recall_answers_v1';
const PLEDGE_COMPLETED_KEY = 'treasure_roundtable_pledges_v1';

export const DailyWisdomStudio: React.FC<DailyWisdomStudioProps> = ({
  language,
  onNavigateToSection
}) => {
  const isUrdu = language === 'ur';
  const habits = isUrdu ? DAILY_HABITS_UR : DAILY_HABITS;
  const sections = isUrdu ? LETTER_SECTIONS_UR : LETTER_SECTIONS;
  const ArrowIcon = isUrdu ? ArrowLeft : ArrowRight;

  const [subTab, setSubTab] = useState<StudioSubTab>('habits');
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const [habitFilter, setHabitFilter] = useState<string>('All');

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [reflection, setReflection] = useState<string>(() => {
    try {
      return localStorage.getItem(JOURNAL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [recallAnswers, setRecallAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(RECALL_ANSWERS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedPledges, setCompletedPledges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PLEDGE_COMPLETED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECALL_ANSWERS_KEY, JSON.stringify(recallAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [recallAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem(PLEDGE_COMPLETED_KEY, JSON.stringify(completedPledges));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedPledges]);

  const toggleHabit = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePledge = (kitId: string) => {
    setCompletedPledges((prev) =>
      prev.includes(kitId) ? prev.filter((item) => item !== kitId) : [...prev, kitId]
    );
  };

  const handleSaveReflection = () => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, reflection);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // Ignore storage errors
    }
  };

  const filteredHabits = useMemo(() => {
    if (habitFilter === 'All') return habits;
    return habits.filter(
      (h) => h.category === habitFilter || h.frequency === habitFilter
    );
  }, [habits, habitFilter]);

  const filteredSections = useMemo(() => {
    if (domainFilter === 'All') return sections;
    return sections.filter((s) => s.modernContext.domain === domainFilter);
  }, [sections, domainFilter]);

  const completionPct = Math.round((completedIds.length / habits.length) * 100);

  const recallStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    RECALL_CHALLENGES.forEach((ch) => {
      const picked = recallAnswers[ch.id];
      if (picked) {
        answered += 1;
        const opt = ch.options.find((o) => o.id === picked);
        if (opt?.isCorrect) correct += 1;
      }
    });
    return { answered, correct, total: RECALL_CHALLENGES.length };
  }, [recallAnswers]);

  const habitCategoryOptions = [
    { key: 'All', labelEn: 'All', labelUr: 'سب' },
    { key: 'Self-Mastery', labelEn: 'Self-Mastery', labelUr: 'ضبطِ نفس' },
    { key: 'Leadership & Work', labelEn: 'Leadership & Work', labelUr: 'قیادت اور کام' },
    { key: 'Social Equity', labelEn: 'Social Equity', labelUr: 'سماجی انصاف' },
    { key: 'Communication', labelEn: 'Communication', labelUr: 'گفتگو اور سماعت' }
  ];

  const domainOptions = isUrdu
    ? [
        { key: 'All', label: 'سب' },
        { key: 'قیادت اور انتظام', label: 'قیادت اور انتظام' },
        { key: 'شہری اور عوامی پالیسی', label: 'شہری اور عوامی پالیسی' },
        { key: 'ذاتی اخلاقیات', label: 'ذاتی اخلاقیات' },
        { key: 'حکمتِ عملی اور سفارتکاری', label: 'حکمتِ عملی اور سفارتکاری' }
      ]
    : [
        { key: 'All', label: 'All' },
        { key: 'Leadership & Management', label: 'Leadership & Management' },
        { key: 'Civic & Public Policy', label: 'Civic & Public Policy' },
        { key: 'Personal Ethics', label: 'Personal Ethics' },
        { key: 'Strategy & Diplomacy', label: 'Strategy & Diplomacy' }
      ];

  const freqLabel = (freq: string) => {
    if (!isUrdu) return freq;
    const map: Record<string, string> = {
      'Daily Morning': 'روزانہ صبح',
      'During Work': 'دورانِ کار',
      'Daily Evening': 'روزانہ شام',
      'Weekly Review': 'ہفتہ وار جائزہ'
    };
    return map[freq] || freq;
  };

  const catLabel = (cat: string) => {
    if (!isUrdu) return cat;
    const found = habitCategoryOptions.find((o) => o.key === cat);
    return found ? found.labelUr : cat;
  };

  const subTabs: { id: StudioSubTab; labelEn: string; labelUr: string; icon: React.ReactNode }[] = [
    {
      id: 'habits',
      labelEn: 'Daily Habits & Modern Map',
      labelUr: 'روزمرہ عادات اور جدید تناظر',
      icon: <CheckSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
    },
    {
      id: 'recall',
      labelEn: 'Active Recall ("Spot the Trap")',
      labelUr: 'ذہنی مشق (غلطی پہچانیں)',
      icon: <BrainCircuit className="h-4 w-4 shrink-0" aria-hidden="true" />
    },
    {
      id: 'roundtable',
      labelEn: 'Family & Team Roundtable Kits',
      labelUr: '۱۵ منٹ خاندانی و ٹیم نشستیں',
      icon: <MessageSquareHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
    }
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-8 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-10 lg:px-8 2xl:px-10">
      <div className="flex flex-col gap-5 border-b pb-6 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">
            {isUrdu ? 'جدید تناظر، ذہنی مشق اور روزمرہ عملی زندگی' : 'Modern Contexts, Active Recall & Daily Practice Studio'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--text-secondary)' }}>
            {isUrdu
              ? 'ساتویں صدی کے ان لازوال اصولوں کو روزمرہ معمولات، سچائی جانچنے کی مشقوں اور خاندانی و دفتری گفتگو میں ڈھالیں۔ آپ کی پیشرفت آپ کے براؤزر میں محفوظ رہتی ہے۔'
              : 'Transform timeless 7th-century principles into daily habits, diagnostic recall drills, and 15-minute family or team roundtable kits. Progress stays saved privately in your browser.'}
          </p>
        </div>

        {/* Workspace Sub-Tab Switcher */}
        <div
          className="inline-flex flex-wrap gap-1 rounded-xl border p-1"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
          role="tablist"
          aria-label={isUrdu ? 'عملی مشق کے شعبے' : 'Daily practice sections'}
        >
          {subTabs.map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {tab.icon}
                <span>{isUrdu ? tab.labelUr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: Daily Routine Builder, Journal & Modern Context Map */}
      {subTab === 'habits' && (
        <div className="space-y-12">
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              className="rounded-2xl border p-6 sm:p-8 lg:col-span-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-end sm:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    {isUrdu ? 'روزمرہ معمول اور عملی عادات' : 'Daily Routine & Practice Checklist'}
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu
                      ? 'خط ۵۳ سے اخذ کردہ گیارہ ٹھوس عادات۔ آج جن پر عمل کیا ان پر نشان لگائیں۔'
                      : 'Eleven concrete habits anchored directly in Letter 53. Check off what you practiced today.'}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-sm font-semibold text-blue-900">
                    {completedIds.length}/{habits.length} ({completionPct}%)
                  </span>
                  {completedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCompletedIds([])}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-50"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{isUrdu ? 'دوبارہ ترتیب' : 'Reset'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Bar */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {habitCategoryOptions.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setHabitFilter(opt.key)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      habitFilter === opt.key
                        ? 'bg-zinc-900 text-white'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {isUrdu ? opt.labelUr : opt.labelEn}
                  </button>
                ))}
              </div>

              {/* Habits List */}
              <div className="mt-5 space-y-3">
                {filteredHabits.map((habit) => {
                  const done = completedIds.includes(habit.id);
                  return (
                    <div
                      key={habit.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        done ? 'border-emerald-700/40 bg-emerald-50/40' : ''
                      }`}
                      style={{
                        borderColor: done ? undefined : 'var(--border-hairline)',
                        backgroundColor: done ? undefined : 'var(--bg-canvas)'
                      }}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          type="button"
                          onClick={() => toggleHabit(habit.id)}
                          aria-label={done ? `Mark "${habit.title}" incomplete` : `Mark "${habit.title}" complete`}
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-blue-900 transition-colors hover:bg-blue-50"
                        >
                          {done ? (
                            <CheckSquare className="h-5 w-5 text-emerald-700" />
                          ) : (
                            <Square className="h-5 w-5 text-zinc-400" />
                          )}
                        </button>

                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className={`text-base font-semibold ${done ? (isUrdu ? 'text-emerald-900' : 'line-through text-zinc-500') : ''}`}>
                              {habit.title}
                            </h3>
                            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                              {freqLabel(habit.frequency)} · {catLabel(habit.category)}
                            </span>
                          </div>

                          <p className="font-reading mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {habit.concretePractice}
                          </p>

                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
                            <span className="italic" style={{ color: 'var(--text-muted)' }}>
                              {isUrdu ? `”${habit.anchorQuote}“` : `“${habit.anchorQuote}”`}
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigateToSection(habit.sectionId)}
                              className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline"
                            >
                              <span>{habit.sectionLabel}</span>
                              <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reflection Journal */}
            <div
              className="flex flex-col justify-between rounded-2xl border p-6 lg:col-span-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div>
                <h2 className="font-display text-xl font-semibold">
                  {isUrdu ? 'ذاتی خود احتسابی ڈائری' : 'Personal Application Journal'}
                </h2>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {isUrdu
                    ? 'آج آپ نے خط ۵۳ کے کس اصول پر عمل کیا یا کہاں مشکل پیش آئی؟ یہ تحریر صرف آپ کے اپنے آلے پر محفوظ رہتی ہے۔'
                    : 'Write one honest observation on where you applied—or struggled with—a principle from Letter 53 today. Saved locally on your device.'}
                </p>

                <div
                  className="mt-4 rounded-xl border p-3.5 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <strong className="text-zinc-900">
                    {isUrdu ? 'رہنما سوال: ' : 'Guiding Prompt: '}
                  </strong>
                  {isUrdu
                    ? 'آج میں نے کہاں انا پر انصاف کو ترجیح دی، یا اپنے گرد کسی خاموش ضرورت مند کا خیال رکھا؟'
                    : 'Where did I choose calm fairness over ego, or notice a silent need around me today?'}
                </div>

                <label htmlFor="daily-reflection-input" className="sr-only">
                  Personal reflection notes
                </label>
                <textarea
                  id="daily-reflection-input"
                  rows={9}
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder={isUrdu ? 'آج کا اپنا محاسبہ یا عملی عزم یہاں تحریر کریں...' : 'Write your reflection or daily intention here...'}
                  className="font-reading mt-4 w-full rounded-xl border p-3.5 text-sm focus:border-blue-800 focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)'
                  }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveReflection}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  {savedNotice ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{isUrdu ? 'محفوظ ہو گیا' : 'Saved Locally'}</span>
                    </>
                  ) : (
                    <span>{isUrdu ? 'تحریر محفوظ کریں' : 'Save Reflection'}</span>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Modern Context Translator Grid */}
          <section
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex flex-col gap-4 border-b pb-5 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {isUrdu ? 'تمام ۱۴ ابواب کا جدید زندگی میں اطلاق' : 'Modern Context Translator Across All 14 Sections'}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {isUrdu
                    ? 'خط ۵۳ کی لازوال بصیرت اور جدید قیادت، عوامی پالیسی و ذاتی زندگی کی عام غلطیوں کا تقابل کریں۔'
                    : 'Contrast timeless insights from Letter 53 with common failure patterns in modern leadership, civic policy, and everyday life.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {domainOptions.map((dom) => (
                  <button
                    key={dom.key}
                    type="button"
                    onClick={() => setDomainFilter(dom.key)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      domainFilter === dom.key
                        ? 'bg-blue-900 text-white'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {dom.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredSections.map((sec) => (
                <article
                  key={sec.id}
                  className="flex flex-col justify-between rounded-xl border p-5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)'
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span>
                        {isUrdu
                          ? `باب ${sec.order} · ${sec.modernContext.domain}`
                          : `Sec ${String(sec.order).padStart(2, '0')} · ${sec.modernContext.domain}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateToSection(sec.id)}
                        className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline"
                      >
                        <span>{isUrdu ? 'متن پڑھیں' : 'Read Text'}</span>
                        <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="font-display mt-2 text-lg font-semibold">
                      {sec.title}
                    </h3>

                    <p className="font-reading mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {sec.modernContext.insight}
                    </p>
                  </div>

                  <div className="mt-4 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
                    <span className="font-semibold text-red-700">
                      {isUrdu ? 'جدید دور کی عام غلطی: ' : 'Common Modern Trap: '}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {sec.modernContext.contrastMistake}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: Active Recall ("Spot the Trap") Quizzes */}
      {subTab === 'recall' && (
        <section className="space-y-6">
          <div
            className="flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <div>
              <h2 className="font-display text-2xl font-semibold">
                {isUrdu ? 'ذہنی مشق: غلطی اور حکمتِ عملی پہچانیں' : 'Active Recall Drills · "Spot the Governance Trap"'}
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'حقیقی زندگی کی صورتحال پڑھیں اور پہچانیں کہ اس میں خط ۵۳ کا کون سا اصول ٹوٹ رہا ہے یا لاگو ہو رہا ہے۔'
                  : 'Test how sharply you recognize Letter 53 diagnostic traps inside modern civic, team, and everyday situations.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="rounded-xl border px-4 py-2 text-xs font-semibold text-blue-950"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
              >
                <span className="font-mono-tabular text-base font-bold text-blue-900">
                  {recallStats.correct} / {recallStats.total}
                </span>{' '}
                <span>{isUrdu ? 'درست جوابات' : 'mastered'}</span>
              </div>

              {recallStats.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setRecallAnswers({})}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold hover:bg-zinc-50"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isUrdu ? 'کوئز دوبارہ شروع کریں' : 'Reset Quiz'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {RECALL_CHALLENGES.map((challenge, idx) => {
              const selectedOptId = recallAnswers[challenge.id];
              const selectedOpt = challenge.options.find((o) => o.id === selectedOptId);
              const isAnswered = Boolean(selectedOpt);

              return (
                <article
                  key={challenge.id}
                  className="flex flex-col justify-between rounded-2xl border p-6"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-mono-tabular font-semibold text-blue-900">
                        {isUrdu ? `چیلنج ${idx + 1}` : `Drill 0${idx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateToSection(challenge.sectionId)}
                        className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline"
                      >
                        <span>{isUrdu ? 'متعلقہ باب پڑھیں' : 'Source Section'}</span>
                        <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    <p
                      className="font-reading mt-3 rounded-xl border p-4 text-sm"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                    >
                      {isUrdu ? challenge.scenarioUr : challenge.scenarioEn}
                    </p>

                    <h3 className="mt-4 text-base font-semibold text-zinc-900">
                      {isUrdu ? challenge.questionUr : challenge.questionEn}
                    </h3>

                    <div className="mt-3 space-y-2">
                      {challenge.options.map((opt) => {
                        const isPicked = selectedOptId === opt.id;
                        let styleClass = 'border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50';
                        if (isAnswered) {
                          if (opt.isCorrect) {
                            styleClass = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isPicked && !opt.isCorrect) {
                            styleClass = 'border-red-600 bg-red-50 text-red-950';
                          } else {
                            styleClass = 'border-zinc-200 bg-zinc-50 text-zinc-500';
                          }
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setRecallAnswers((prev) => ({
                                ...prev,
                                [challenge.id]: opt.id
                              }))
                            }
                            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm transition-colors ${styleClass}`}
                          >
                            <span>{isUrdu ? opt.textUr : opt.textEn}</span>
                            {isAnswered && opt.isCorrect && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                            )}
                            {isAnswered && isPicked && !opt.isCorrect && (
                              <XCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 rounded-xl border p-4 text-xs ${
                        selectedOpt?.isCorrect
                          ? 'border-emerald-700/30 bg-emerald-50/50 text-emerald-950'
                          : 'border-amber-700/30 bg-amber-50/60 text-zinc-900'
                      }`}
                    >
                      <div className="font-semibold">
                        {selectedOpt?.isCorrect
                          ? isUrdu ? 'بالکل درست تجزیہ!' : 'Spot-on Diagnosis'
                          : isUrdu ? 'صحیح نکتہ سمجھیں:' : 'Key Principle from Letter 53:'}
                      </div>
                      <p className="font-reading mt-1 leading-relaxed">
                        {isUrdu ? challenge.explanationUr : challenge.explanationEn}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SUB-TAB 3: 15-Minute Family & Team Roundtable Discussion Kits */}
      {subTab === 'roundtable' && (
        <section className="space-y-6">
          <div
            className="rounded-2xl border p-6"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {isUrdu ? '۱۵ منٹ کی خاندانی و ٹیم مباحثہ نشستیں' : 'Guided 15-Minute Family & Team Roundtable Kits'}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {isUrdu
                    ? 'گھر کے افراد، طلبہ یا دفتر کی ٹیم کے ساتھ ہر ہفتے ایک موضوع پڑھیں—ہر عمر کے لیے مخصوص سوالات اور ہفتہ وار عملی عہد کے ساتھ۔'
                    : 'Ready-to-run 15-minute group sessions spanning kids, youth, and adults—anchored by vocalized Arabic text, translation, and a weekly action pledge.'}
                </p>
              </div>
              <div className="font-mono-tabular text-xs font-semibold text-blue-900">
                {completedPledges.length} / {DISCUSSION_KITS.length}{' '}
                {isUrdu ? 'نشستیں مکمل' : 'pledges active'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {DISCUSSION_KITS.map((kit) => {
              const pledged = completedPledges.includes(kit.id);
              const prompts = isUrdu ? kit.promptsUr : kit.promptsEn;

              return (
                <article
                  key={kit.id}
                  className="flex flex-col justify-between rounded-2xl border p-6"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span>{isUrdu ? kit.durationLabelUr : kit.durationLabelEn}</span>
                      <button
                        type="button"
                        onClick={() => onNavigateToSection(kit.sectionId)}
                        className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline"
                      >
                        <span>{isUrdu ? 'متن کھولیں' : 'Open Section'}</span>
                        <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="font-display mt-2 text-xl font-semibold">
                      {isUrdu ? kit.titleUr : kit.titleEn}
                    </h3>

                    {/* Anchor Arabic + Translation */}
                    <div
                      className="mt-4 rounded-xl border p-4"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                    >
                      <p dir="rtl" lang="ar" className="font-arabic text-lg font-bold text-blue-950">
                        {kit.anchorArabic}
                      </p>
                      <p className="font-reading mt-2 text-sm italic" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? `”${kit.anchorQuoteUr}“` : `“${kit.anchorQuoteEn}”`}
                      </p>
                    </div>

                    {/* Multi-age Roundtable Prompts */}
                    <div className="mt-4 space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {isUrdu ? 'گفتگو کے ۳ رہنما سوالات' : '3-Step Multi-Age Discussion Prompts'}
                      </div>
                      {prompts.map((prompt, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm"
                          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
                        >
                          <span className="font-mono-tabular mt-0.5 text-xs font-bold text-blue-900">
                            0{pIdx + 1}
                          </span>
                          <span className="font-reading" style={{ color: 'var(--text-primary)' }}>
                            {prompt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Weekly Action Pledge */}
                  <div
                    className={`mt-5 rounded-xl border p-4 transition-colors ${
                      pledged ? 'border-emerald-700/40 bg-emerald-50/50' : ''
                    }`}
                    style={{
                      borderColor: pledged ? undefined : 'var(--border-hairline)',
                      backgroundColor: pledged ? undefined : 'var(--bg-canvas)'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => togglePledge(kit.id)}
                      className="flex w-full items-start gap-3 text-start"
                    >
                      {pledged ? (
                        <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      ) : (
                        <Square className="mt-0.5 h-5 w-5 shrink-0 text-zinc-400" />
                      )}
                      <div>
                        <div className="text-xs font-semibold text-emerald-900">
                          {isUrdu ? 'اس ہفتے کا اجتماعی عہد:' : 'Weekly Action Pledge:'}
                        </div>
                        <p className="font-reading mt-0.5 text-sm text-zinc-800">
                          {isUrdu ? kit.weeklyPledgeUr : kit.weeklyPledgeEn}
                        </p>
                      </div>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
