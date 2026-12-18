import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sprout
} from 'lucide-react';
import { MENTAL_MODELS, SOCIETAL_CLASSES } from '../data/analyticsModel';
import { MENTAL_MODELS_UR, SOCIETAL_CLASSES_UR } from '../data/analyticsUrdu';
import { LETTER_SECTIONS } from '../data/letter53Data';
import { LETTER_SECTIONS_UR } from '../data/letter53Urdu';
import { CRISIS_SCENARIOS, DIAGNOSTIC_ITEMS } from '../data/pedagogyStudioData';
import { Language } from '../types/letter';

const AUDIT_STORAGE_KEY = 'treasure_health_audit_v1';
const CRISIS_STORAGE_KEY = 'treasure_crisis_choices_v1';

interface MentalModelsLabProps {
  language: Language;
  onNavigateToSection: (sectionId: string) => void;
}

type TimingQuadrantId = 'haste' | 'timely' | 'stubborn' | 'rectify';

interface TimingQuadrant {
  id: TimingQuadrantId;
  badgeEn: string;
  badgeUr: string;
  titleEn: string;
  titleUr: string;
  quoteEn: string;
  quoteUr: string;
  trapEn: string;
  trapUr: string;
  ruleEn: string;
  ruleUr: string;
  modernEn: string;
  modernUr: string;
  tone: 'emerald' | 'amber' | 'crimson' | 'lapis';
}

const TIMING_QUADRANTS: TimingQuadrant[] = [
  {
    id: 'haste',
    badgeEn: 'AVOID · TOO EARLY',
    badgeUr: 'اجتناب · وقت سے پہلے',
    titleEn: 'Premature Haste',
    titleUr: 'قبل از وقت جلد بازی',
    quoteEn: 'Do not make haste to do a thing before its time.',
    quoteUr: 'کسی کام میں وقت سے پہلے جلد بازی نہ کرو۔',
    trapEn: 'Acting out of impatience or fear before facts ripen and people are prepared.',
    trapUr: 'حقائق کے پکنے اور تیاری مکمل ہونے سے پہلے بے صبری یا خوف کے تحت اقدام کر بیٹھنا۔',
    ruleEn: 'Verify evidence, consult uncorrupted advisors, and wait until conditions mature.',
    ruleUr: 'شواہد کی تصدیق کریں، دیانتدار مشیروں سے رائے لیں اور حالات کے پکنے تک صبر کریں۔',
    modernEn: 'Shipping half-baked policy, knee-jerk firing, or announcing strategy without execution readiness.',
    modernUr: 'بغیر تیاری بڑی پالیسی کا اعلان یا مکمل حقائق جانے بغیر کسی کے خلاف فوری کارروائی۔',
    tone: 'amber'
  },
  {
    id: 'timely',
    badgeEn: 'TARGET · RIPE MOMENT',
    badgeUr: 'مطلوب · عین موزوں وقت',
    titleEn: 'Timely Execution',
    titleUr: 'بروقت درست اقدام',
    quoteEn: 'Nor put it off when the right moment arrives. Perform everything in its proper time.',
    quoteUr: 'اور جب صحیح وقت آ جائے تو ٹال مٹول نہ کرو۔ ہر کام اس کے مناسب وقت پر انجام دو۔',
    trapEn: 'Indecisive hesitation or endless committees letting a solvable window close.',
    trapUr: 'بے جا ہچکچاہٹ یا طویل اجلاسوں کے ذریعے درست موقع ہاتھ سے ضائع کر دینا۔',
    ruleEn: 'Dispose of today’s decisive work today; seize aligned windows immediately.',
    ruleUr: 'آج کا ضروری کام آج ہی نمٹائیں اور مناسب وقت آتے ہی فیصلہ کن عمل کریں۔',
    modernEn: 'Same-day petition resolution, seizing strategic openings, and swift relief during hardship.',
    modernUr: 'درخواستوں کا اسی دن حل، بروقت ریلیف کی فراہمی اور مواقع سے فوری فائدہ اٹھانا۔',
    tone: 'emerald'
  },
  {
    id: 'stubborn',
    badgeEn: 'AVOID · SUNK-COST EGO',
    badgeUr: 'اجتناب · غلطی پر ہٹ دھرمی',
    titleEn: 'Insisting on Error',
    titleUr: 'غلط بات پر اصرار',
    quoteEn: 'Do not insist on doing a wrong thing.',
    quoteUr: 'کسی غلط کام پر ہرگز اصرار نہ کرو۔',
    trapEn: 'Protecting personal pride or sunk costs by defending a broken policy after flaws appear.',
    trapUr: 'انا یا پرانی سرمایہ کاری بچانے کے لیے کسی واضح غلط فیصلے پر اڑے رہنا۔',
    ruleEn: 'Separate self-worth from policy errors; halt harmful actions immediately upon discovery.',
    ruleUr: 'ذاتی وقار کو غلطی کے دفاع سے الگ کریں اور خرابی ظاہر ہوتے ہی غلط عمل روک دیں۔',
    modernEn: 'Escalating failing projects, defending unjust rules to save face, or ignoring frontline feedback.',
    modernUr: 'ناکام منصوبے پر مزید وسائل جھونکنا یا شرمندگی سے بچنے کے لیے غلط حکم برقرار رکھنا۔',
    tone: 'crimson'
  },
  {
    id: 'rectify',
    badgeEn: 'TARGET · RAPID REPAIR',
    badgeUr: 'مطلوب · فوری اصلاحِ خطا',
    titleEn: 'Prompt Rectification',
    titleUr: 'بلا تاخیر اصلاحِ خطا',
    quoteEn: 'Nor show slackness in rectifying a wrong thing... and let everything occupy its proper place.',
    quoteUr: 'اور کسی غلط بات کی اصلاح میں سستی نہ دکھاؤ... اور ہر چیز کو اس کے اصل مقام پر رکھو۔',
    trapEn: 'Treating repair as low-priority paperwork while affected citizens bear ongoing harm.',
    trapUr: 'غلطی کی درستی کو معمولی یا کل کا کام سمجھ کر ٹالنا جبکہ متاثرین نقصان اٹھاتے رہیں۔',
    ruleEn: 'Openly explain corrections, restore injured parties, and close suspicions before resentment grows.',
    ruleUr: 'کھل کر اصلاح کریں، متاثرہ فریق کی تلافی کریں اور بدگمانی بڑھنے سے پہلے شک دور کریں۔',
    modernEn: 'Transparent bug/policy reversals, immediate restitution, and rapid blameless post-mortems.',
    modernUr: 'غلطی کا کھلا اعتراف، متاثرین کا فوری ازالہ اور شفاف احتسابی اصلاح۔',
    tone: 'lapis'
  }
];

export const MentalModelsLab: React.FC<MentalModelsLabProps> = ({
  language,
  onNavigateToSection
}) => {
  const isUrdu = language === 'ur';
  const societalClasses = isUrdu ? SOCIETAL_CLASSES_UR : SOCIETAL_CLASSES;
  const mentalModels = isUrdu ? MENTAL_MODELS_UR : MENTAL_MODELS;
  const sections = isUrdu ? LETTER_SECTIONS_UR : LETTER_SECTIONS;
  const ArrowIcon = isUrdu ? ArrowLeft : ArrowRight;

  // Model 01: Legitimacy Equation state
  const [massesWelfare, setMassesWelfare] = useState(78);
  const [taxFairness, setTaxFairness] = useState(72);
  const [eliteFavoritism, setEliteFavoritism] = useState(20);
  const [rulerAloofness, setRulerAloofness] = useState(18);

  // Model 02: Societal Class state
  const [selectedClassId, setSelectedClassId] = useState<string>('cultivators');

  // Model 03: Productive Soil Flywheel state
  const [soilInvestment, setSoilInvestment] = useState(80);
  const [crisisRelief, setCrisisRelief] = useState(75);

  // Model 04: 4-Quadrant Timing Matrix state
  const [activeQuadrantId, setActiveQuadrantId] = useState<TimingQuadrantId>('timely');

  // Models 05-16 Explorer state
  const [selectedModelId, setSelectedModelId] = useState<string>('mm-fiscal-accountability');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Sub-view mode inside Mental Models Lab
  const [labTab, setLabTab] = useState<'frameworks' | 'decisions' | 'audit'>('frameworks');

  // Crisis Decision Simulator state
  const [trackFilter, setTrackFilter] = useState<'all' | 'civic' | 'workplace' | 'everyday'>('all');
  const [activeScenarioId, setActiveScenarioId] = useState<string>(CRISIS_SCENARIOS[0].id);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(CRISIS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // 10-Dimension Health Audit state
  const [auditScores, setAuditScores] = useState<Record<string, number>>(() => {
    const defaults: Record<string, number> = {};
    DIAGNOSTIC_ITEMS.forEach((d) => {
      defaults[d.id] = 4;
    });
    try {
      const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch {
      return defaults;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CRISIS_STORAGE_KEY, JSON.stringify(selectedChoices));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedChoices]);

  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(auditScores));
    } catch {
      // Ignore storage quota errors
    }
  }, [auditScores]);

  const filteredScenarios = useMemo(() => {
    if (trackFilter === 'all') return CRISIS_SCENARIOS;
    return CRISIS_SCENARIOS.filter((s) => s.track === trackFilter);
  }, [trackFilter]);

  const activeScenario =
    filteredScenarios.find((s) => s.id === activeScenarioId) || filteredScenarios[0];
  const activeChoiceId = selectedChoices[activeScenario.id];
  const activeChoice = activeScenario.choices.find((c) => c.id === activeChoiceId);

  const auditSummary = useMemo(() => {
    const total = DIAGNOSTIC_ITEMS.reduce((sum, item) => sum + (auditScores[item.id] ?? 3), 0);
    const pct = Math.round((total / (DIAGNOSTIC_ITEMS.length * 5)) * 100);
    const flagged = DIAGNOSTIC_ITEMS.filter((item) => (auditScores[item.id] ?? 3) <= 3);
    return { pct, flagged };
  }, [auditScores]);

  const simulation = useMemo(() => {
    const positive = massesWelfare * 0.45 + taxFairness * 0.35 + (100 - rulerAloofness) * 0.2;
    const penalty = eliteFavoritism * 0.48 + rulerAloofness * 0.3;
    const legitimacy = Math.max(0, Math.min(100, Math.round(positive - penalty * 0.55 + 18)));
    const crisisResilience = Math.max(
      0,
      Math.min(100, Math.round(massesWelfare * 0.55 + (100 - eliteFavoritism) * 0.3 + taxFairness * 0.15))
    );

    let statusLabel = isUrdu ? '● متوازن اور مضبوط' : '● BALANCED & RESILIENT';
    let statusColor = '#047857';
    let diagnosis = isUrdu
      ? 'عام لوگوں کی خوشنودی اور انصاف ادارہ جاتی استحکام کی ضمانت ہے۔ مشکل وقت میں شہری خود آگے بڑھ کر ریاست کا بوجھ بانٹتے ہیں۔'
      : 'The contentment of the many anchors institutional stability. In moments of difficulty, citizens voluntarily share burdens rather than abandoning leadership.';

    if (legitimacy < 45) {
      statusLabel = isUrdu ? '▲ غیر مستحکم اور ناکام' : '▲ FRAGILE & STERILISED';
      statusColor = '#b91c1c';
      diagnosis = isUrdu
        ? 'باب ۴ کی تنبیہ: چند خواص کو خوش کر کے عام عوام کو نظر انداز کرنے سے جھوٹی وفاداری پیدا ہوتی ہے—مصیبت کے وقت خواص انصاف سے بھاگ نکلیں گے۔'
        : 'Warning from Section 04: Appeasing the privileged few while neglecting the public produces shallow loyalty—elites will side-track justice and vanish in crisis.';
    } else if (legitimacy < 72) {
      statusLabel = isUrdu ? '◆ کشیدہ توازن' : '◆ STRAINED EQUILIBRIUM';
      statusColor = '#b45309';
      diagnosis = isUrdu
        ? 'عوام سے دوری یا طرف داری اعتماد کو گھٹا رہی ہے۔ براہِ راست عوامی رابطہ بحال کریں اور پیداواری طبقے پر بوجھ کم کریں۔'
        : 'Aloofness or partial favoritism is eroding clarity. Re-establish direct open contact with frontline people and reduce burdens on productive contributors.';
    }

    const tiltDeg = Math.max(-16, Math.min(16, (eliteFavoritism - massesWelfare + 30) * 0.18));

    return { legitimacy, crisisResilience, statusLabel, statusColor, diagnosis, tiltDeg };
  }, [massesWelfare, taxFairness, eliteFavoritism, rulerAloofness, isUrdu]);

  // Soil Flywheel calculation across 5 periods
  const soilSimulation = useMemo(() => {
    const periods = [1, 2, 3, 4, 5];
    const investNorm = soilInvestment / 100;
    const reliefNorm = crisisRelief / 100;

    // Stewardship curve: modest dip or steady base in year 1-2 if investing heavily, then compounds manifold
    const stewardshipPoints = periods.map((yr) => {
      const earlyDip = yr === 1 ? (1 - investNorm * 0.16) * 52 : 52;
      const growth = Math.pow(1 + 0.16 * investNorm + 0.08 * reliefNorm, yr - 1);
      const val = Math.min(100, Math.round(earlyDip * growth));
      return { yr, val };
    });

    // Feverish extraction baseline (inverse of stewardship, starts high then decays)
    const extractionIntensity = Math.max(0.15, 1 - (investNorm * 0.6 + reliefNorm * 0.4));
    const extractionPoints = periods.map((yr) => {
      const initialSpike = 56 + extractionIntensity * 28;
      const decay = Math.pow(Math.max(0.68, 0.92 - extractionIntensity * 0.24), yr - 1);
      const val = Math.max(12, Math.min(100, Math.round(initialSpike * decay)));
      return { yr, val };
    });

    const year5Prosperity = stewardshipPoints[4].val;
    const publicTrust = Math.max(
      10,
      Math.min(100, Math.round(soilInvestment * 0.55 + crisisRelief * 0.45))
    );

    let statusLabel = isUrdu ? '● کئی گنا بڑھتی خوشحالی' : '● COMPOUNDING PROSPERITY';
    let statusColor = '#047857';
    let diagnosis = isUrdu
      ? 'باب ۱۰ کا اصول: پیداواری زمین کی دیکھ بھال اور آفات میں فوری ٹیکس چھوٹ نے عوامی اعتماد پختہ کر دیا ہے—آج کی چھوٹ کل کئی گنا بڑھ کر لوٹے گی۔'
      : 'Section 10 Law: Investing in productive capacity and lowering taxes during hardship builds deep confidence—short-term relief returns manifold in resilient prosperity.';

    if (publicTrust < 45) {
      statusLabel = isUrdu ? '▲ بربادی اور قحط کا چکر' : '▲ EXTRACTIVE COLLAPSE';
      statusColor = '#b91c1c';
      diagnosis = isUrdu
        ? 'باب ۱۰ کی تنبیہ: پیداواری مدد کے بغیر بے رحم وصولی کسان کو توڑ دیتی ہے—ابتدائی منافع جلد ہی زمین کی ویرانی اور ریاست کے زوال میں بدل جاتا ہے۔'
        : 'Warning from Section 10: Demanding revenue without improving land capacity ruins producers—initial spikes quickly decay into depleted soil and political collapse.';
    } else if (publicTrust < 72) {
      statusLabel = isUrdu ? '◆ کمزور بحالی' : '◆ FRAGILE RECOVERY';
      statusColor = '#b45309';
      diagnosis = isUrdu
        ? 'بحران میں ٹیکس ریلیف یا بنیادی سرمایہ کاری ناکافی ہے۔ پائیدار آمدنی کے لیے پہلے پیداواری طبقے کا بوجھ ہلکا کریں۔'
        : 'Reinvestment or crisis relief is insufficient. Ease burdens on producers first so sustainable revenue can compound.';
    }

    return {
      stewardshipPoints,
      extractionPoints,
      year5Prosperity,
      publicTrust,
      statusLabel,
      statusColor,
      diagnosis
    };
  }, [soilInvestment, crisisRelief, isUrdu]);

  const activeQuadrant =
    TIMING_QUADRANTS.find((q) => q.id === activeQuadrantId) || TIMING_QUADRANTS[1];
  const selectedClass =
    societalClasses.find((c) => c.id === selectedClassId) || societalClasses[0];
  const selectedModel =
    mentalModels.find((m) => m.id === selectedModelId) || mentalModels[0];

  const chartCoord = (idx: number, val: number) => {
    const x = 68 + idx * 92;
    const y = 165 - (val / 100) * 125;
    return { x, y };
  };

  const stewardshipPolyline = soilSimulation.stewardshipPoints
    .map((p, i) => {
      const c = chartCoord(i, p.val);
      return `${c.x},${c.y}`;
    })
    .join(' ');

  const extractionPolyline = soilSimulation.extractionPoints
    .map((p, i) => {
      const c = chartCoord(i, p.val);
      return `${c.x},${c.y}`;
    })
    .join(' ');

  return (
    <div className="mx-auto max-w-[1600px] space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-10 lg:px-8 2xl:px-10">
      <div className="border-b pb-6" style={{ borderColor: 'var(--border-hairline)' }}>
        <h1 className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">
          {isUrdu ? 'فکری ماڈلز، فیصلہ سازی اور تشخیصی آئینہ' : 'Mental Models, Crisis Decisions & Health Audit'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--text-secondary)' }}>
          {isUrdu
            ? 'امام علیؑ کا یہ خط نظامِ مملکت کا ایک مکمل سائنسی و اخلاقی دستور ہے۔ سمیلیٹرز چلائیں، حقیقی بحرانوں میں مالک کی جگہ فیصلہ کریں اور اپنے ادارے یا کردار کا ۱۰ نکاتی جائزہ لیں۔'
            : 'Imam Ali’s letter operates as a rigorous systems treatise. Test governance simulators, step into crisis decision roleplay, and audit your organization or personal habits against 10 core anti-patterns.'}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLabTab('frameworks')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              labTab === 'frameworks'
                ? 'border-blue-900 bg-blue-900 text-white'
                : 'bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
            style={{ borderColor: labTab === 'frameworks' ? undefined : 'var(--border-hairline)' }}
          >
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? 'سمیلیٹرز اور ۱۲ فکری ماڈلز' : 'Simulators & 12 Models'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLabTab('decisions')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              labTab === 'decisions'
                ? 'border-blue-900 bg-blue-900 text-white'
                : 'bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
            style={{ borderColor: labTab === 'decisions' ? undefined : 'var(--border-hairline)' }}
          >
            <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? 'بحران میں فیصلہ سازی (مالک کی جگہ)' : 'Walk in Malik’s Sandals (Decisions)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLabTab('audit')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              labTab === 'audit'
                ? 'border-blue-900 bg-blue-900 text-white'
                : 'bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
            style={{ borderColor: labTab === 'audit' ? undefined : 'var(--border-hairline)' }}
          >
            <Activity className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? '۱۰ نکاتی کردار و ادارہ جاتی آڈٹ' : 'Anti-Pattern Mirror (Health Audit)'}</span>
          </button>
        </div>
      </div>

      {labTab === 'decisions' && (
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
                {isUrdu
                  ? 'مالک اشتر کی جگہ فیصلہ کیجیے: دباؤ میں اخلاقی و عملی آزمائش'
                  : 'Walk in Malik’s Sandals: Branching Decision Dilemmas'}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'عملی زندگی یا قیادت کے مشکل حالات میں ایک راستہ چنیں، اس کے فوری اور طویل مدتی اثرات دیکھیں اور خط ۵۳ کی اصل عربی و ترجمے والی دلیل کھولیں۔'
                  : 'Choose a response under realistic pressure, inspect immediate and 2nd-order fallout, and unlock the exact Letter 53 clause predicting that outcome.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', labelEn: 'All Tracks', labelUr: 'تمام منظرنامے' },
                  { id: 'civic', labelEn: 'Civic / Governor', labelUr: 'ریاست و عوام' },
                  { id: 'workplace', labelEn: 'Team / Workplace', labelUr: 'دفتر و قیادت' },
                  { id: 'everyday', labelEn: 'Student / Everyday', labelUr: 'روزمرہ و طلبہ' }
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTrackFilter(t.id);
                    const firstMatch = CRISIS_SCENARIOS.find((s) => t.id === 'all' || s.track === t.id);
                    if (firstMatch) setActiveScenarioId(firstMatch.id);
                  }}
                  className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    trackFilter === t.id
                      ? 'border-blue-900 bg-blue-900 text-white'
                      : 'hover:bg-zinc-50'
                  }`}
                  style={{ borderColor: trackFilter === t.id ? undefined : 'var(--border-hairline)' }}
                >
                  {isUrdu ? t.labelUr : t.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Scenario selector list */}
            <div className="space-y-2.5 lg:col-span-4">
              {filteredScenarios.map((sc) => {
                const selected = sc.id === activeScenario.id;
                const answered = Boolean(selectedChoices[sc.id]);
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScenarioId(sc.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-start transition-colors ${
                      selected
                        ? 'border-blue-900 bg-blue-50/70 font-semibold text-blue-950'
                        : 'hover:bg-zinc-50'
                    }`}
                    style={{ borderColor: selected ? undefined : 'var(--border-hairline)' }}
                  >
                    <div className="pe-2">
                      <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        {isUrdu ? sc.settingUr : sc.settingEn}
                      </div>
                      <div className="mt-1 text-sm">{isUrdu ? sc.titleUr : sc.titleEn}</div>
                    </div>
                    {answered ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowIcon className="h-4 w-4 text-zinc-300 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedChoices({})}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isUrdu ? 'تمام فیصلے دوبارہ شروع کریں' : 'Reset All Scenarios'}</span>
              </button>
            </div>

            {/* Active dilemma & outcome reveal */}
            <div
              className="rounded-xl border p-6 lg:col-span-8"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div className="text-xs font-semibold text-blue-900">
                {isUrdu ? activeScenario.settingUr : activeScenario.settingEn}
              </div>
              <h3 className="font-display mt-1 text-2xl font-semibold">
                {isUrdu ? activeScenario.titleUr : activeScenario.titleEn}
              </h3>
              <p className="font-reading mt-3 text-base" style={{ color: 'var(--text-primary)' }}>
                {isUrdu ? activeScenario.dilemmaUr : activeScenario.dilemmaEn}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {isUrdu ? 'اپنا فیصلہ منتخب کریں:' : 'Select Your Decision:'}
                </div>
                {activeScenario.choices.map((ch) => {
                  const chosen = ch.id === activeChoiceId;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() =>
                        setSelectedChoices((prev) => ({ ...prev, [activeScenario.id]: ch.id }))
                      }
                      className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-start text-sm font-medium transition-colors ${
                        chosen
                          ? 'border-blue-900 bg-blue-900 text-white'
                          : 'bg-white hover:bg-zinc-50'
                      }`}
                      style={{ borderColor: chosen ? undefined : 'var(--border-hairline)' }}
                    >
                      <span>{isUrdu ? ch.labelUr : ch.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {activeChoice && (
                <div className="mt-6 space-y-4 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold"
                      style={{
                        color:
                          activeChoice.outcomeTone === 'optimal'
                            ? '#047857'
                            : activeChoice.outcomeTone === 'mixed'
                            ? '#b45309'
                            : '#b91c1c'
                      }}
                    >
                      {activeChoice.outcomeTone === 'optimal'
                        ? isUrdu
                          ? '● عادلانہ اور پائیدار نتیجہ'
                          : '● STEWARDSHIP & RESILIENCE'
                        : activeChoice.outcomeTone === 'mixed'
                        ? isUrdu
                          ? '◆ وقتی تسکین مگر کمزور نتیجہ'
                          : '◆ SHORT-TERM PATCH · HIDDEN STRAIN'
                        : isUrdu
                        ? '▲ زوال اور بحران کا نتیجہ'
                        : '▲ EXTRACTION & SYSTEMIC COLLAPSE'}
                    </span>

                    <button
                      type="button"
                      onClick={() => onNavigateToSection(activeChoice.sectionId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                    >
                      <span>
                        {isUrdu
                          ? `متعلقہ باب (${activeChoice.sectionId.replace('sec-', '')}) پڑھیں`
                          : `Open Section ${activeChoice.sectionId.replace('sec-', '')}`}
                      </span>
                      <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-zinc-900">
                        {isUrdu ? 'فوری اثر' : 'Immediate Impact'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? activeChoice.immediateImpactUr : activeChoice.immediateImpactEn}
                      </p>
                    </div>
                    <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="text-xs font-semibold text-blue-900">
                        {isUrdu ? 'طویل مدتی نتیجہ (دوسرا مرحلہ)' : 'Second-Order Outcome'}
                      </div>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? activeChoice.secondOrderUr : activeChoice.secondOrderEn}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border bg-white p-5" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div className="text-xs font-semibold text-emerald-800">
                      {isUrdu ? 'خط ۵۳ کی اصل عبارت' : 'Unlocked Letter 53 Precedent'}
                    </div>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic mt-2 text-lg text-zinc-900"
                    >
                      {activeChoice.citationArabic}
                    </p>
                    <p className="mt-2 border-t pt-2.5 text-sm italic" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                      {isUrdu ? `”${activeChoice.citationUr}“` : `“${activeChoice.citationEn}”`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {labTab === 'audit' && (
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
                {isUrdu
                  ? 'خرابیوں کا آئینہ: ۱۰ نکاتی ذاتی و ادارہ جاتی صحت کا جائزہ'
                  : 'The Anti-Pattern Mirror: 10-Dimension Health Audit'}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--text-secondary)' }}>
                {isUrdu
                  ? 'اپنی ٹیم، خاندان یا ذاتی عادات کو خط ۵۳ کے ۱۰ بنیادی معیارات پر ۱ سے ۵ تک نمبر دیں تاکہ چھپے ہوئے خطرات کی فوری نشاندہی ہو سکے۔'
                  : 'Score your team, organization, or household from 1 (Rarely) to 5 (Consistently) across ten safeguards from Letter 53 to surface hidden institutional decay.'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-end">
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {isUrdu ? 'مجموعی توازن اسکور' : 'Overall Alignment Score'}
                </div>
                <div className="font-mono-tabular text-2xl font-semibold text-blue-900">
                  {auditSummary.pct}%
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const reset: Record<string, number> = {};
                  DIAGNOSTIC_ITEMS.forEach((d) => {
                    reset[d.id] = 4;
                  });
                  setAuditScores(reset);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isUrdu ? 'ری سیٹ' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {DIAGNOSTIC_ITEMS.map((item, idx) => {
                const score = auditScores[item.id] ?? 4;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border p-4"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)'
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-blue-900">
                        {String(idx + 1).padStart(2, '0')}. {isUrdu ? item.pillarUr : item.pillarEn}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              setAuditScores((prev) => ({ ...prev, [item.id]: val }))
                            }
                            className={`h-8 w-8 rounded-md border text-xs font-mono-tabular font-semibold transition-colors ${
                              score === val
                                ? val <= 2
                                  ? 'border-red-700 bg-red-700 text-white'
                                  : val === 3
                                  ? 'border-amber-700 bg-amber-700 text-white'
                                  : 'border-emerald-800 bg-emerald-800 text-white'
                                : 'bg-white text-zinc-700 hover:bg-zinc-100'
                            }`}
                            style={{ borderColor: score === val ? undefined : 'var(--border-hairline)' }}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm" style={{ color: 'var(--text-primary)' }}>
                      {isUrdu ? item.promptUr : item.promptEn}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div
                className="rounded-xl border p-6"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)'
                }}
              >
                <h3 className="font-display text-xl font-semibold">
                  {isUrdu ? 'تشخیصی خلاصہ اور اصلاحی ابواب' : 'Diagnostic Diagnosis & Remedies'}
                </h3>
                <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {auditSummary.flagged.length === 0
                    ? isUrdu
                      ? 'بہترین! تمام دس شعبوں میں ۴ یا ۵ نمبر بتاتے ہیں کہ آپ کا نظام دیانت، رسائی اور شفافیت پر مضبوطی سے قائم ہے۔'
                      : 'Strong posture: all ten dimensions sit at 4–5, showing healthy safeguards against ego, secrecy, and favoritism.'
                    : isUrdu
                    ? `${auditSummary.flagged.length} شعبوں میں ۳ یا اس سے کم نمبر ہیں جہاں فوری اصلاح کی ضرورت ہے:`
                    : `${auditSummary.flagged.length} dimension(s) scored 3 or below and merit targeted attention:`}
                </p>

                <div className="mt-4 space-y-3">
                  {auditSummary.flagged.map((flag) => (
                    <div
                      key={flag.id}
                      className="rounded-xl border bg-white p-4"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-red-700">
                          {isUrdu ? flag.pillarUr : flag.pillarEn} ({auditScores[flag.id]}/5)
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigateToSection(flag.sectionId)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                        >
                          <span>
                            {isUrdu ? 'علاج پڑھیں' : `Read Sec ${flag.sectionId.replace('sec-', '')}`}
                          </span>
                          <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {isUrdu ? flag.lowScoreWarningUr : flag.lowScoreWarningEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {labTab === 'frameworks' && (
      <React.Fragment>
      {/* Model 1: Interactive Legitimacy Equation Simulator */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-col gap-3 border-b pb-5 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isUrdu ? 'فکری ماڈل ۰۱ · باب ۴' : 'Mental Model 01 · Section 04'}
            </div>
            <h2 className="font-display mt-1 text-2xl font-semibold">
              {isUrdu
                ? 'جوازِ حکومت کی مساوات: عام عوام بمقابلہ مراعات یافتہ خواص'
                : 'The Legitimacy Equation: Masses vs. The Privileged Few'}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? '”عام لوگوں کی ناراضی خواص کی خوشنودی کو بیکار کر دیتی ہے، جبکہ چند خواص کی ناراضی عوام کی اکثریت کی خوشنودی میں ختم ہو جاتی ہے۔“'
                : '“The discontent of the masses sterilises the contentment of the privileged few and the discontent of the few loses itself in the contentment of the many.”'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToSection('sec-04')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isUrdu ? 'باب ۴ پڑھیں' : 'Read Section 04'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Sliders */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-masses" className="font-medium">
                  {isUrdu ? 'عام عوام کی فلاح و انصاف' : 'Masses Welfare & Justice'}
                </label>
                <span className="font-mono-tabular font-semibold text-emerald-800">
                  {massesWelfare}%
                </span>
              </div>
              <input
                id="slider-masses"
                type="range"
                min={0}
                max={100}
                value={massesWelfare}
                onChange={(e) => setMassesWelfare(Number(e.target.value))}
                className="mt-2 w-full accent-blue-900"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-tax" className="font-medium">
                  {isUrdu ? 'پیداوار میں سرمایہ کاری اور منصفانہ ٹیکس' : 'Productive Reinvestment & Tax Fairness'}
                </label>
                <span className="font-mono-tabular font-semibold text-emerald-800">
                  {taxFairness}%
                </span>
              </div>
              <input
                id="slider-tax"
                type="range"
                min={0}
                max={100}
                value={taxFairness}
                onChange={(e) => setTaxFairness(Number(e.target.value))}
                className="mt-2 w-full accent-blue-900"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-elite" className="font-medium">
                  {isUrdu ? 'خواص کی طرف داری اور ناجائز مراعات' : 'Elite Favoritism & Unearned Privilege'}
                </label>
                <span className="font-mono-tabular font-semibold text-amber-800">
                  {eliteFavoritism}%
                </span>
              </div>
              <input
                id="slider-elite"
                type="range"
                min={0}
                max={100}
                value={eliteFavoritism}
                onChange={(e) => setEliteFavoritism(Number(e.target.value))}
                className="mt-2 w-full accent-amber-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-aloof" className="font-medium">
                  {isUrdu ? 'حاکم کی تنہائی پسندی اور رکاوٹیں' : 'Leader Aloofness & Gatekeeping'}
                </label>
                <span className="font-mono-tabular font-semibold text-red-700">
                  {rulerAloofness}%
                </span>
              </div>
              <input
                id="slider-aloof"
                type="range"
                min={0}
                max={100}
                value={rulerAloofness}
                onChange={(e) => setRulerAloofness(Number(e.target.value))}
                className="mt-2 w-full accent-red-700"
              />
            </div>

            {/* Scenario Presets */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMassesWelfare(88);
                  setTaxFairness(85);
                  setEliteFavoritism(10);
                  setRulerAloofness(12);
                }}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {isUrdu ? 'منظرنامہ: عادلانہ امانت' : 'Scenario: Just Stewardship'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMassesWelfare(24);
                  setTaxFairness(28);
                  setEliteFavoritism(86);
                  setRulerAloofness(78);
                }}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {isUrdu ? 'منظرنامہ: خواص کی اجارہ داری' : 'Scenario: Elite Capture'}
              </button>
            </div>
          </div>

          {/* Live SVG Scale & Telemetry Output */}
          <div
            className="flex flex-col justify-between rounded-xl border p-6 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: simulation.statusColor }}
              >
                {simulation.statusLabel}
              </span>
              <div className="flex items-center gap-5 text-xs">
                <span>
                  {isUrdu ? 'عوامی جواز:' : 'Civic Legitimacy:'}{' '}
                  <strong className="font-mono-tabular text-base">{simulation.legitimacy}/100</strong>
                </span>
                <span>
                  {isUrdu ? 'بحران میں مضبوطی:' : 'Crisis Resilience:'}{' '}
                  <strong className="font-mono-tabular text-base">{simulation.crisisResilience}/100</strong>
                </span>
              </div>
            </div>

            <div dir="ltr">
              <svg
                viewBox="0 0 540 205"
                className="my-3 w-full max-h-[205px]"
                role="img"
                aria-label="Equilibrium scale comparing common public welfare against privileged elite capture"
              >
                <polygon points="270,162 252,188 288,188" fill="#1e3a8a" />
                <line x1="175" y1="188" x2="365" y2="188" stroke="#cbd5e1" strokeWidth="2" />

                <g transform={`rotate(${simulation.tiltDeg} 270 160)`}>
                  <line x1="95" y1="160" x2="445" y2="160" stroke="#18181b" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="270" cy="160" r="6" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3" />

                  <line x1="110" y1="160" x2="86" y2="112" stroke="#71717a" strokeWidth="1.5" />
                  <line x1="110" y1="160" x2="134" y2="112" stroke="#71717a" strokeWidth="1.5" />
                  <rect x="44" y="68" width="132" height="44" rx="8" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
                  <text
                    x="110"
                    y="95"
                    textAnchor="middle"
                    className="fill-emerald-900 text-[12px] font-semibold"
                    style={{ fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)' }}
                  >
                    {isUrdu ? `عوام (${massesWelfare})` : `The Many (${massesWelfare})`}
                  </text>

                  <line x1="430" y1="160" x2="406" y2="112" stroke="#71717a" strokeWidth="1.5" />
                  <line x1="430" y1="160" x2="454" y2="112" stroke="#71717a" strokeWidth="1.5" />
                  <rect x="364" y="68" width="132" height="44" rx="8" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
                  <text
                    x="430"
                    y="95"
                    textAnchor="middle"
                    className="fill-amber-900 text-[12px] font-semibold"
                    style={{ fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)' }}
                  >
                    {isUrdu ? `خواص (${eliteFavoritism})` : `The Few (${eliteFavoritism})`}
                  </text>
                </g>
              </svg>
            </div>

            <div className="border-t pt-4 text-sm" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
              {simulation.diagnosis}
            </div>
          </div>
        </div>
      </section>

      {/* Model 2: The Productive Soil Flywheel Simulator (Section 10) */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-col gap-3 border-b pb-5 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              <Sprout className="h-3.5 w-3.5 text-emerald-800 shrink-0" aria-hidden="true" />
              <span>{isUrdu ? 'فکری ماڈل ۰۲ · باب ۱۰' : 'Mental Model 02 · Section 10'}</span>
            </div>
            <h2 className="font-display mt-1 text-2xl font-semibold">
              {isUrdu
                ? 'زرخیز زمین اور پیداوار کا فلائ وہیل: وصولی سے پہلے تعمیر'
                : 'The Productive Soil Flywheel: Capacity Before Extraction'}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? '”تمہیں خراج وصول کرنے سے زیادہ زمین کی آبادی اور اصلاح کی فکر کرنی چاہیے، کیونکہ خراج زمین کو زرخیز بنائے بغیر حاصل نہیں ہو سکتا۔“'
                : '“You should regard the proper upkeep of the land in cultivation as of greater importance than the collection of revenue, for revenue cannot be derived except by making the land productive.”'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToSection('sec-10')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isUrdu ? 'باب ۱۰ پڑھیں' : 'Read Section 10'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-soil-invest" className="font-medium">
                  {isUrdu ? 'پیداواری زمین اور اوزاروں پر سرمایہ کاری' : 'Productive Land & Producer Reinvestment'}
                </label>
                <span className="font-mono-tabular font-semibold text-emerald-800">
                  {soilInvestment}%
                </span>
              </div>
              <input
                id="slider-soil-invest"
                type="range"
                min={0}
                max={100}
                value={soilInvestment}
                onChange={(e) => setSoilInvestment(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-800"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-crisis-relief" className="font-medium">
                  {isUrdu ? 'قحط، سیلاب یا بحران میں ٹیکس معافی' : 'Disaster & Hardship Tax Relief'}
                </label>
                <span className="font-mono-tabular font-semibold text-blue-900">
                  {crisisRelief}%
                </span>
              </div>
              <input
                id="slider-crisis-relief"
                type="range"
                min={0}
                max={100}
                value={crisisRelief}
                onChange={(e) => setCrisisRelief(Number(e.target.value))}
                className="mt-2 w-full accent-blue-900"
              />
            </div>

            <div className="rounded-xl border p-4 text-xs" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
              {isUrdu
                ? 'تقابلی اصول: سبز لکیر طویل مدتی زرخیز معیشت دکھاتی ہے، جبکہ سرخ لکیر "اقتدار چھن جانے کے خوف سے ہر قیمت پر دولت سمیٹنے" والی مختصر مدتی لوٹ کا انجام دکھاتی ہے۔'
                : 'Dual-curve insight: The green trajectory models patient reinvestment; the crimson trajectory shows rulers “bent feverishly on accumulating wealth out of fear their rule might not last.”'}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSoilInvestment(88);
                  setCrisisRelief(85);
                }}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {isUrdu ? 'منظرنامہ: طویل مدتی خوشحالی' : 'Scenario: Cultivate First'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSoilInvestment(18);
                  setCrisisRelief(12);
                }}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {isUrdu ? 'منظرنامہ: خوفزدہ ٹیکس وصولی' : 'Scenario: Feverish Extraction'}
              </button>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-6 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: soilSimulation.statusColor }}>
                {soilSimulation.statusLabel}
              </span>
              <div className="flex items-center gap-5 text-xs">
                <span>
                  {isUrdu ? 'پانچویں دور کی خوشحالی:' : 'Year-5 Prosperity:'}{' '}
                  <strong className="font-mono-tabular text-base text-emerald-900">
                    {soilSimulation.year5Prosperity}/100
                  </strong>
                </span>
                <span>
                  {isUrdu ? 'عوامی اعتماد:' : 'Taxpayer Trust:'}{' '}
                  <strong className="font-mono-tabular text-base text-blue-900">
                    {soilSimulation.publicTrust}/100
                  </strong>
                </span>
              </div>
            </div>

            <div dir="ltr">
              <svg
                viewBox="0 0 500 205"
                className="my-3 w-full max-h-[210px]"
                role="img"
                aria-label="5-period comparison chart between capacity-first stewardship and feverish wealth extraction"
              >
                {/* Grid baselines */}
                {[40, 82, 124, 165].map((y) => (
                  <line key={y} x1="56" y1={y} x2="452" y2={y} stroke="#e4e2dc" strokeWidth="1" strokeDasharray="3 3" />
                ))}
                <line x1="56" y1="165" x2="452" y2="165" stroke="#a1a1aa" strokeWidth="1.5" />

                {/* Extraction baseline curve */}
                <polyline
                  fill="none"
                  stroke="#b91c1c"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  points={extractionPolyline}
                />
                {soilSimulation.extractionPoints.map((pt, idx) => {
                  const c = chartCoord(idx, pt.val);
                  return <circle key={`ext-${pt.yr}`} cx={c.x} cy={c.y} r="4" fill="#b91c1c" />;
                })}

                {/* Capacity stewardship curve */}
                <polyline
                  fill="none"
                  stroke="#047857"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={stewardshipPolyline}
                />
                {soilSimulation.stewardshipPoints.map((pt, idx) => {
                  const c = chartCoord(idx, pt.val);
                  return (
                    <g key={`stew-${pt.yr}`}>
                      <circle cx={c.x} cy={c.y} r="5" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
                      <text
                        x={c.x}
                        y={c.y - 10}
                        textAnchor="middle"
                        className="fill-emerald-900 text-[10px] font-semibold font-mono-tabular"
                      >
                        {pt.val}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis labels */}
                {soilSimulation.stewardshipPoints.map((pt, idx) => {
                  const c = chartCoord(idx, 0);
                  return (
                    <text
                      key={`yr-${pt.yr}`}
                      x={c.x}
                      y={184}
                      textAnchor="middle"
                      className="fill-zinc-600 text-[11px]"
                      style={{ fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)' }}
                    >
                      {isUrdu ? `دور ${pt.yr}` : `Yr ${pt.yr}`}
                    </text>
                  );
                })}

                {/* Legend */}
                <rect x="64" y="6" width="12" height="3" fill="#047857" />
                <text
                  x="82"
                  y="11"
                  className="fill-emerald-900 text-[11px] font-semibold"
                  style={{ fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)' }}
                >
                  {isUrdu ? 'پیداواری تعمیر و ریلیف' : 'Capacity-First Stewardship'}
                </text>

                <rect x="268" y="6" width="12" height="3" fill="#b91c1c" />
                <text
                  x="286"
                  y="11"
                  className="fill-red-800 text-[11px] font-semibold"
                  style={{ fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)' }}
                >
                  {isUrdu ? 'بے رحم فوری وصولی' : 'Feverish Extraction'}
                </text>
              </svg>
            </div>

            <div className="border-t pt-4 text-sm" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
              {soilSimulation.diagnosis}
            </div>
          </div>
        </div>
      </section>

      {/* Model 3: The Four-Quadrant Timing & Error Matrix (Section 14) */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-col gap-3 border-b pb-5 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              <Clock className="h-3.5 w-3.5 text-blue-900 shrink-0" aria-hidden="true" />
              <span>{isUrdu ? 'فکری ماڈل ۰۳ · باب ۱۴' : 'Mental Model 03 · Section 14'}</span>
            </div>
            <h2 className="font-display mt-1 text-2xl font-semibold">
              {isUrdu
                ? 'چوکھنڈا وقت اور اصلاحِ خطا میٹرکس'
                : 'The Four-Quadrant Timing & Correction Matrix'}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {isUrdu
                ? '”کسی کام میں وقت سے پہلے جلد بازی نہ کرو، اور جب صحیح وقت آ جائے تو سستی نہ دکھاؤ۔ کسی غلط بات پر اصرار نہ کرو اور غلطی کی اصلاح میں دیر نہ کرو۔“ کسی بھی خانے پر کلک کریں۔'
                : '“Do not make haste to do a thing before its time, nor put it off when the right moment arrives. Do not insist on doing a wrong thing, nor show slackness in rectifying a wrong thing.” Click any quadrant.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToSection('sec-14')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isUrdu ? 'باب ۱۴ پڑھیں' : 'Read Section 14'}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 2x2 Interactive Quadrant Selector */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {TIMING_QUADRANTS.map((quad) => {
              const selected = quad.id === activeQuadrant.id;
              const accentClass =
                quad.tone === 'emerald'
                  ? 'text-emerald-800'
                  : quad.tone === 'amber'
                  ? 'text-amber-800'
                  : quad.tone === 'crimson'
                  ? 'text-red-700'
                  : 'text-blue-900';
              const activeBorder =
                quad.tone === 'emerald'
                  ? 'border-emerald-700 bg-emerald-50/50'
                  : quad.tone === 'amber'
                  ? 'border-amber-700 bg-amber-50/50'
                  : quad.tone === 'crimson'
                  ? 'border-red-700 bg-red-50/50'
                  : 'border-blue-900 bg-blue-50/50';

              return (
                <button
                  key={quad.id}
                  type="button"
                  onClick={() => setActiveQuadrantId(quad.id)}
                  className={`flex min-h-[145px] flex-col justify-between rounded-xl border p-4 text-start transition-colors ${
                    selected ? activeBorder : 'hover:bg-zinc-50'
                  }`}
                  style={{
                    borderColor: selected ? undefined : 'var(--border-hairline)',
                    backgroundColor: selected ? undefined : 'var(--bg-canvas)'
                  }}
                >
                  <div>
                    <div className={`text-xs font-semibold ${accentClass}`}>
                      {isUrdu ? quad.badgeUr : quad.badgeEn}
                    </div>
                    <h3 className="font-display mt-1.5 text-lg font-semibold text-zinc-900">
                      {isUrdu ? quad.titleUr : quad.titleEn}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu ? `”${quad.quoteUr}“` : `“${quad.quoteEn}”`}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Quadrant Diagnostic */}
          <div
            className="flex flex-col justify-between rounded-xl border p-6 lg:col-span-6"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div>
              <div className="text-xs font-semibold text-blue-900">
                {isUrdu ? activeQuadrant.badgeUr : activeQuadrant.badgeEn}
              </div>
              <h3 className="font-display mt-1 text-2xl font-semibold">
                {isUrdu ? activeQuadrant.titleUr : activeQuadrant.titleEn}
              </h3>

              <blockquote className="mt-3 border-y py-3 font-reading text-sm italic" style={{ borderColor: 'var(--border-hairline)' }}>
                {isUrdu ? `”${activeQuadrant.quoteUr}“` : `“${activeQuadrant.quoteEn}”`}
              </blockquote>

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-red-700">
                    {isUrdu ? 'نفسیاتی جال: ' : 'Cognitive Trap: '}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu ? activeQuadrant.trapUr : activeQuadrant.trapEn}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-emerald-800">
                    {isUrdu ? 'عملی ضابطہ: ' : 'Operational Rule: '}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu ? activeQuadrant.ruleUr : activeQuadrant.ruleEn}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-blue-900">
                    {isUrdu ? 'جدید مثال: ' : 'Modern Context: '}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {isUrdu ? activeQuadrant.modernUr : activeQuadrant.modernEn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Model 4: The 7-Class Interdependent Social Ecosystem */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            {isUrdu ? 'فکری ماڈل ۰۴ · ابواب ۷ تا ۱۱' : 'Mental Model 04 · Sections 07–11'}
          </div>
          <h2 className="font-display mt-1 text-2xl font-semibold">
            {isUrdu
              ? 'باہمی انحصار کے سات سماجی طبقات کا نظام'
              : 'The Seven-Class Ecosystem of Mutual Dependence'}
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {isUrdu
              ? '”ایک طبقے کی ترقی دوسرے کی ترقی پر منحصر ہے، اور کوئی طبقہ دوسرے سے بے نیاز نہیں ہو سکتا۔“ کسی بھی طبقے پر کلک کر کے تفصیل دیکھیں۔'
              : '“The progress of one is dependent on the progress of every other, and none can afford to be independent of the other.” Select any class to inspect its systemic role and risks.'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="space-y-2">
              {societalClasses.map((cls) => {
                const isSelected = cls.id === selectedClass.id;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClassId(cls.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-start transition-colors ${
                      isSelected
                        ? 'border-blue-900 bg-blue-50/70 font-semibold text-blue-950'
                        : 'hover:bg-zinc-50'
                    }`}
                    style={{
                      borderColor: isSelected ? undefined : 'var(--border-hairline)'
                    }}
                  >
                    <div className="pe-2">
                      <div className="text-sm">{cls.name}</div>
                      <div className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                        {cls.role}
                      </div>
                    </div>
                    <ArrowIcon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-blue-900' : 'text-zinc-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-6 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold">
                  {selectedClass.name}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateToSection(selectedClass.sectionId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{isUrdu ? 'اصل متن دیکھیں' : 'View Source Text'}</span>
                  <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-1.5 text-sm font-medium text-blue-900">
                {selectedClass.role}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{isUrdu ? 'نظام کو کیا فراہم کرتا ہے' : 'Provides to the Whole'}</span>
                  </div>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedClass.providesToState}
                  </p>
                </div>

                <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
                    <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{isUrdu ? 'کن پر انحصار کرتا ہے' : 'Depends On'}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedClass.dependsOn.map((dep) => (
                      <li key={dep}>· {dep}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
                    <CheckCircle2 className="h-4 w-4 text-blue-900 shrink-0" aria-hidden="true" />
                    <span>{isUrdu ? 'ان کے بارے میں حاکم کا فرض' : 'Leader’s Duty Toward Them'}</span>
                  </div>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedClass.leadersDuty}
                  </p>
                </div>

                <div className="rounded-xl border bg-white p-4" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-700">
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{isUrdu ? 'نظامی بگاڑ کا خطرہ' : 'Systemic Failure Risk'}</span>
                  </div>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedClass.corruptionRisk}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Models 5-16: Strategic Frameworks Explorer (All 12 Decision & Governance Models) */}
      <section
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            {isUrdu
              ? `تمام ${mentalModels.length} اسٹریٹجک فکری ماڈلز`
              : `Complete Library · ${mentalModels.length} Strategic Governance & Behavioral Models`}
          </div>
          <h2 className="font-display mt-1 text-2xl font-semibold">
            {isUrdu
              ? 'اسٹریٹجک گورننس لوپس، جوابدہی، مشاورت اور فیصلہ سازی کے ماڈلز'
              : 'Strategic Governance Loops, Fiscal Accountability, Advisory Filters & Cultural Laws'}
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {mentalModels.map((model, idx) => {
              const active = model.id === selectedModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setSelectedModelId(model.id);
                    setActiveStepIdx(0);
                  }}
                  className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-start text-xs sm:text-sm font-medium transition-colors ${
                    isUrdu ? 'leading-relaxed' : ''
                  } ${
                    active
                      ? 'border-blue-900 bg-blue-900 text-white'
                      : 'hover:bg-zinc-50'
                  }`}
                  style={{
                    borderColor: active ? undefined : 'var(--border-hairline)'
                  }}
                >
                  <span className="opacity-75 me-1.5 font-mono-tabular">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {model.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold">
              {selectedModel.title}
            </h3>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {selectedModel.subtitle}
            </p>

            <blockquote className="mt-4 border-y py-3.5 font-reading text-sm italic" style={{ borderColor: 'var(--border-hairline)' }}>
              {isUrdu ? `”${selectedModel.sourceQuote}“` : `“${selectedModel.sourceQuote}”`}
            </blockquote>

            <div className="mt-4 space-y-3 text-sm">
              <div>
                <span className="font-semibold text-blue-900">
                  {isUrdu ? 'بنیادی اصول: ' : 'Core Principle: '}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>{selectedModel.corePrinciple}</span>
              </div>
              <div>
                <span className="font-semibold text-emerald-800">
                  {isUrdu ? 'جدید مثال: ' : 'Modern Parallel: '}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>{selectedModel.modernParallel}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedModel.sectionRefs.map((sid) => {
                const sec = sections.find((s) => s.id === sid);
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => onNavigateToSection(sid)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:border-blue-800 hover:text-blue-900"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span>
                      {isUrdu
                        ? `باب ${sec ? sec.order : sid}`
                        : `Sec ${sec ? String(sec.order).padStart(2, '0') : sid}`}
                    </span>
                    <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {selectedModel.steps.map((step, idx) => {
              const isFocused = idx === activeStepIdx;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-start transition-colors ${
                    isFocused
                      ? 'border-blue-900 bg-blue-50/50'
                      : 'hover:bg-zinc-50'
                  }`}
                  style={{
                    borderColor: isFocused ? undefined : 'var(--border-hairline)',
                    backgroundColor: isFocused ? undefined : 'var(--bg-canvas)'
                  }}
                >
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">
                      {step.label}
                    </div>
                    <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <strong className="text-emerald-800">
                        {isUrdu ? 'طریقۂ کار: ' : 'Mechanism: '}
                      </strong>
                      {step.mechanism}
                    </p>
                  </div>
                  <p className="mt-3 border-t pt-2.5 text-xs" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                    <strong className="text-red-700">
                      {isUrdu ? 'خلاف ورزی کا نتیجہ: ' : 'If Violated: '}
                    </strong>
                    {step.failureMode}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      </React.Fragment>
      )}
    </div>
  );
};
